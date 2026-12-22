import { FOLDER_CUBE_MODELS } from "./ServerFolders";
import { FOLDER_CUBES } from "shared/SharedFolders";
import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";
import { CubeState, CubeType } from "shared/cube/CubeType";
import { HttpService, Workspace } from "@rbxts/services";
import { SPAWNABLES } from "./SpawnableCubes";
import { RegistryKey } from "shared/Registries";
import { CUBE_GROUND_TICK_SPEED, CUBE_HOLD_TICK_SPEED, CUBE_MODEL_TAG, CUBE_STATE_ID_ATTR } from "./CubeModel";
import { COMBINING } from "./recipe/RecipeRegistry";
import { TwoIngridientRecipeInput } from "./recipe/TwoIngridientRecipe";

const CUBE_SPAWN_SPEED_MULT_ATTR = "CubeSpawnSpeedMult";
const CUBE_COMBINE_COOLDOWN_END_ATTR = "CubeCombineCooldownEnd";
const CUBE_COMBINE_COOLDOWN = 0.5;
const MODEL_STATES = new Map<string, CubeState>();

function initWorkspaceAttrs(): void {
    Workspace.SetAttribute(CUBE_SPAWN_SPEED_MULT_ATTR, 1);
    Workspace.SetAttribute(CUBE_COMBINE_COOLDOWN_END_ATTR, 0);
}

function getRandomSpawnableState(): CubeState {
    const i = math.random(0, SPAWNABLES.size() - 1);
    const tospawn = SPAWNABLES[i];
    return tospawn;
}

function destroyGroundCube(cubeModel: Model) {
    const state = cubeModel.GetAttribute(CUBE_STATE_ID_ATTR);
    if (!typeIs(state, "string")) {
        return;
    }
    MODEL_STATES.delete(state);
    cubeModel.Destroy();
}

function tryCombine(cubeModel: Model, hitModel: Model) {
    const cooldownEnd = Workspace.GetAttribute(CUBE_COMBINE_COOLDOWN_END_ATTR); // this is wacky but surprisingly thread safe
    if (!typeIs(cooldownEnd, "number")) {
        return;
    }
    if (cooldownEnd > os.clock()) {
        return;
    }
    Workspace.SetAttribute(CUBE_COMBINE_COOLDOWN_END_ATTR, os.clock() + CUBE_COMBINE_COOLDOWN);
    print(`trying to combine ${cubeModel.Name} + ${hitModel.Name}`);
    const recipe = COMBINING.FindFirstMatch(new TwoIngridientRecipeInput(cubeModel.Name, hitModel.Name));
    if (recipe === undefined) {
        return;
    }
    const cubeKey = CUBE_TYPES.Find(recipe.outputstate.GetCubeType()); // FIXME:this should be an id lookup
    if (cubeKey === undefined) {
        return;
    }
    spawnCubeAt(cubeKey, recipe.outputstate, cubeModel.GetPivot());
    destroyGroundCube(cubeModel);
    destroyGroundCube(hitModel);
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
        if (hitModel.HasTag(CUBE_MODEL_TAG) && hitModel.IsA("Model")) {
            tryCombine(cubeModel, hitModel);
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
    newModel.PrimaryPart = newModel.FindFirstChild("Core") as BasePart;
    const id = HttpService.GenerateGUID(false);
    MODEL_STATES.set(id, cubeState);
    newModel.SetAttribute(CUBE_STATE_ID_ATTR, id);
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
        const speedMult = Workspace.GetAttribute(CUBE_SPAWN_SPEED_MULT_ATTR);
        if (!typeIs(speedMult, "number")) {
            return;
        }
        const waitMult = 1 / speedMult;
        task.wait(3 * waitMult);
        const spawnableState = getRandomSpawnableState();
        const key = CUBE_TYPES.Find(spawnableState.GetCubeType());
        if (key !== undefined) {
            spawnCubeAt(key, spawnableState, new CFrame(0, 5, 0));
        }
    }
}

export {
    initWorkspaceAttrs,
    spawnCubeAt,
    getRandomSpawnableState,
    spawnCubesLoop,
    MODEL_STATES,
    CUBE_SPAWN_SPEED_MULT_ATTR,
    CUBE_COMBINE_COOLDOWN_END_ATTR,
    CUBE_COMBINE_COOLDOWN
};
