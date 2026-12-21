import { FOLDER_CUBE_MODELS } from "./ServerFolders";
import { FOLDER_CUBES } from "shared/SharedFolders";
import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";
import { CubeState, CubeType } from "shared/cube/CubeType";
import { HttpService } from "@rbxts/services";
import { SPAWNABLES } from "./SpawnableCubes";
import { RegistryKey } from "shared/Registries";
import { CUBE_GROUND_TICK_SPEED, CUBE_HOLD_TICK_SPEED, CUBE_MODEL_TAG, CUBE_STATE_ID } from "./CubeModel";

const MODEL_STATES = new Map<string, CubeState>();

function getRandomSpawnableState(): CubeState {
    const i = math.random(0, SPAWNABLES.size() - 1);
    const tospawn = SPAWNABLES[i];
    return tospawn;
}

function addWorldCubeConnections(cubeModel: Model): void {
    const core = cubeModel.PrimaryPart;
    if (core === undefined) {
        warn(`CubeModel "${cubeModel.Name}" has no Core`);
        return;
    }
    core.Touched.Connect((hitPart) => {
        const hitModel = hitPart.Parent;
        if (hitModel === undefined) {
            return;
        }
        if (hitModel.HasTag(CUBE_MODEL_TAG)) {
            print(`trying to combine ${cubeModel.Name} + ${hitModel.Name}`);
        }
    });
}

/** creates a completely new unique cube at cframe */
function spawnCubeAt(cubeKey: RegistryKey<CubeType>, cubeState: CubeState, cframe: CFrame): void {
    const cubeName = cubeKey.Name();
    const model = FOLDER_CUBE_MODELS.FindFirstChild(cubeName, true) as Model;
    if (model === undefined) {
        warn('Cube "' + cubeName + '" has no model');
        return;
    }
    const newModel = model.Clone();
    const id = HttpService.GenerateGUID(false);
    MODEL_STATES.set(id, cubeState);
    newModel.SetAttribute(CUBE_STATE_ID, id);
    const properties = cubeKey.Get().GetProperties();
    if (properties.groundTickSpeed !== undefined) {
        newModel.SetAttribute(CUBE_GROUND_TICK_SPEED, properties.groundTickSpeed);
    }
    if (properties.holdTickSpeed !== undefined) {
        newModel.SetAttribute(CUBE_HOLD_TICK_SPEED, properties.holdTickSpeed);
    }
    addWorldCubeConnections(newModel);
    newModel.PivotTo(cframe);
    newModel.Parent = FOLDER_CUBES;
}

function spawnCubesLoop() {
    while (true) {
        task.wait(3);
        const spawnableState = getRandomSpawnableState();
        const key = CUBE_TYPES.Find(spawnableState.GetCubeType());
        if (key !== undefined) {
            spawnCubeAt(key, spawnableState, new CFrame(0, 5, 0));
        }
    }
}

export { spawnCubeAt, getRandomSpawnableState, spawnCubesLoop, MODEL_STATES };
