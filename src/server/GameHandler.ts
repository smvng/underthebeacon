import { Players, RunService } from "@rbxts/services";
import { initWorkspaceAttrs, MODEL_STATES, spawnCubesLoop } from "./CubeHandler";
import { FOLDER_CUBES } from "shared/SharedFolders";
import { CUBE_GROUND_TICK_SPEED, CUBE_HOLD_TICK_SPEED, CUBE_MODEL_TAG, CUBE_STATE_ID_ATTR } from "./CubeModel";
import { initServerCmdr } from "./cmdr/CmdrServerHandler";

function tick(): void {
    for (const cubeModel of FOLDER_CUBES.GetChildren()) {
        if (!cubeModel.IsA("Model") && cubeModel.HasTag(CUBE_MODEL_TAG)) {
            return;
        }
        const groundTickSpeed = cubeModel.GetAttribute(CUBE_GROUND_TICK_SPEED);
        if (!typeIs(groundTickSpeed, "number")) {
            return;
        }
        const cubeStateId = cubeModel.GetAttribute(CUBE_STATE_ID_ATTR);
        if (!typeIs(cubeStateId, "string")) {
            return;
        }
        const cubeState = MODEL_STATES.get(cubeStateId);
        if (cubeState === undefined) {
            return;
        }
        if (cubeState.GetCooldownEnd() > os.clock()) {
            return;
        }
        const cubeType = cubeState.GetCubeType();
        const cooldownEndTime = os.clock() + groundTickSpeed;
        cubeState.SetOnCooldown(os.clock(), cooldownEndTime);
        cubeType.GroundTick(cubeState);
        print(`ticking "${cubeModel.Name}" (ground tick speed of ${groundTickSpeed})`);
    }
    for (const player of Players.GetPlayers()) {
        const heldTool = player.Character?.FindFirstChildOfClass("Tool");
        if (heldTool !== undefined) {
            const heldCube = heldTool.FindFirstChild(heldTool.Name);
            if (heldCube !== undefined) {
                if (heldCube.HasTag(CUBE_MODEL_TAG)) {
                    const holdTickSpeed = heldCube.GetAttribute(CUBE_HOLD_TICK_SPEED);
                    if (holdTickSpeed !== undefined) {
                        print(
                            `ticking "${heldCube.Name}" held by player ${player.Name} (hold tick speed of ${holdTickSpeed})`
                        );
                    }
                }
            }
        }
    }
}

let ticker: RBXScriptConnection | undefined = undefined;

function loadPlayer(player: Player): void {
    print(`Loading player ${player.Name}`);
}

function startAsGame() {
    print("Loading Game");
    initWorkspaceAttrs();
    Players.PlayerAdded.Connect(loadPlayer);
    Players.GetPlayers().forEach(loadPlayer);
    ticker = RunService.Heartbeat.Connect(tick);
    coroutine.wrap(spawnCubesLoop)();
    initServerCmdr();
}

function startAsTutorial() {
    print("Loading Tutorial");
    startAsGame();
}

function exitAsGame() {
    if (ticker !== undefined) {
        ticker.Disconnect();
    }
}

export { startAsGame, startAsTutorial, exitAsGame };
