import { Players, RunService } from "@rbxts/services";
import { initWorkspaceAttrs, MODEL_STATES, spawnCubesLoop } from "./CubeHandler";
import { CUBE_GROUND_TICK_SPEED, CUBE_HOLD_TICK_SPEED, CUBE_MODEL_TAG, CUBE_STATE_ID_ATTR } from "./CubeModel";
import { initServerCmdr } from "./cmdr/CmdrServerHandler";
import {
    IPlayerData,
    IProfileStore,
    ISaveBuildings,
    ISaveCubes,
    ISaveData,
    ISaveDatas
} from "./profilestore/ProfileStore";
import { FOLDER_WORLD_CUBES } from "shared/SharedPaths";
import { FOLDER_SERVER_EXTRA_PACKAGES } from "./ServerPaths";

const ProfileStoreModule = FOLDER_SERVER_EXTRA_PACKAGES.WaitForChild("ProfileStore").WaitForChild(
    "ProfileStore"
) as ModuleScript; // /ExtraPackages/Server/ProfileStore/ProfileStore.luau
const ProfileStore = require(ProfileStoreModule) as IProfileStore;

function tick(): void {
    for (const cubeModel of FOLDER_WORLD_CUBES.GetChildren()) {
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
export const PLAYER_DATAS: Map<Player, IPlayerData> = new Map();
export let saveDatas: ISaveDatas | undefined = undefined;

function loadSaveDatas(serverId: string): void {
    saveDatas = undefined;
    // const saveData = ProfileStore.New<ISaveData>(`${serverId}-SD`, {
    //     saveName: "unknown save",
    //     seed: 1
    // }).StartSessionAsync(`${serverId}-SD`, {
    //     Cancel: () => {
    //         return false;
    //     }
    // });
    // const saveCubes = ProfileStore.New<ISaveCubes>(`${serverId}-SC`, {
    //     codedcubes: [""]
    // }).StartSessionAsync(`${serverId}-SC`, {
    //     Cancel: () => {
    //         return false;
    //     }
    // });
    // const saveBuildings = ProfileStore.New<ISaveBuildings>(`${serverId}-SB`, {
    //     codedbuildings: [""]
    // }).StartSessionAsync(`${serverId}-SB`, {
    //     Cancel: () => {
    //         return false;
    //     }
    // });
    // saveDatas = {
    //     SaveData: saveData,
    //     SaveCubes: saveCubes,
    //     SaveBuildings: saveBuildings
    // };
}

function loadPlayer(player: Player): void {
    print(`Loading player ${player.Name}`);
}

function startAsGame(serverId: string) {
    print(`Loading Game from Server Id ${serverId}`);
    initWorkspaceAttrs();
    loadSaveDatas(serverId);
    Players.PlayerAdded.Connect(loadPlayer);
    Players.GetPlayers().forEach(loadPlayer);
    ticker = RunService.Heartbeat.Connect(tick);
    coroutine.wrap(spawnCubesLoop)();
    initServerCmdr();
}

function exitAsGame() {
    if (ticker !== undefined) {
        ticker.Disconnect();
    }
    if (saveDatas !== undefined) {
        saveDatas.SaveData.EndSession();
        saveDatas.SaveCubes.EndSession();
        saveDatas.SaveBuildings.EndSession();
    }
}

export { startAsGame, exitAsGame };
