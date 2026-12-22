import { FOLDER_CUBE_MODELS } from "./ServerPaths";
import { FOLDER_WORLD_CUBES } from "shared/SharedPaths";
import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";
import { CubeState, CubeType } from "shared/cube/CubeType";
import { HttpService, Workspace } from "@rbxts/services";
import { SPAWNABLES } from "./SpawnableCubes";
import { RegistryKey } from "shared/Registries";
import { CUBE_GROUND_TICK_SPEED, CUBE_HOLD_TICK_SPEED, CUBE_MODEL_TAG, CUBE_STATE_ID_ATTR } from "./CubeModel";
import { COMBINING } from "./recipe/RecipeRegistry";
import { TwoIngridientRecipeInput } from "./recipe/TwoIngridientRecipe";

export const CUBE_NATURAL_SPAWN_LIMIT = 225;
export const CUBE_LOWCOUNT = 30; // if <25 then lowcount
export const CUBE_LOWCOUNT_DELAY = 0.15;
export const CUBE_MIDCOUNT_DELAY = 2; // if >25 & <80 then midcount
export const CUBE_HIGHCOUNT = 80; // if >80 then highcount
export const CUBE_HIGHCOUNT_DELAY = 11;

export const CUBE_SPAWN_SPEED_MULT_ATTR = "CubeSpawnSpeedMult";
export const CUBE_COMBINE_COOLDOWN_END_ATTR = "CubeCombineCooldownEnd";
export const CUBE_COMBINE_COOLDOWN = 0.5;
export const MODEL_STATES = new Map<string, CubeState>();

export function initWorkspaceAttrs(): void {
    Workspace.SetAttribute(CUBE_SPAWN_SPEED_MULT_ATTR, 1);
    Workspace.SetAttribute(CUBE_COMBINE_COOLDOWN_END_ATTR, 0);
}

export function getRandomSpawnableState(): CubeState {
    const i = math.random(0, SPAWNABLES.size() - 1);
    const tospawn = SPAWNABLES[i];
    return tospawn;
}

export function destroyGroundCube(cubeModel: Model) {
    const state = cubeModel.GetAttribute(CUBE_STATE_ID_ATTR);
    if (!typeIs(state, "string")) {
        return;
    }
    MODEL_STATES.delete(state);
    cubeModel.Destroy();
}

export function tryCombine(cubeModel: Model, hitModel: Model) {
    const cooldownEnd = Workspace.GetAttribute(CUBE_COMBINE_COOLDOWN_END_ATTR); // this is wacky but surprisingly thread safe
    if (!typeIs(cooldownEnd, "number")) {
        return;
    }
    if (cooldownEnd > os.clock()) {
        return;
    }
    Workspace.SetAttribute(CUBE_COMBINE_COOLDOWN_END_ATTR, os.clock() + CUBE_COMBINE_COOLDOWN);
    //print(`trying to combine ${cubeModel.Name} + ${hitModel.Name}`);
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

export function addWorldCubeConnections(cubeModel: Model): void {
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
export function spawnCubeAt(cubeKey: RegistryKey<CubeType>, cubeState: CubeState, cframe: CFrame): void {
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
    newModel.Parent = FOLDER_WORLD_CUBES;
}

export function spawnCubesLoop() {
    while (true) {
        const cubeCount = FOLDER_WORLD_CUBES.GetChildren().size();
        if (cubeCount > CUBE_NATURAL_SPAWN_LIMIT) {
            task.wait(1);
            continue;
        }
        const speedMult = Workspace.GetAttribute(CUBE_SPAWN_SPEED_MULT_ATTR);
        if (!typeIs(speedMult, "number")) {
            return;
        }
        const waitMult = 1 / speedMult;
        if (cubeCount < CUBE_LOWCOUNT) {
            task.wait(CUBE_LOWCOUNT_DELAY * waitMult);
        } else if (cubeCount > CUBE_HIGHCOUNT) {
            task.wait(CUBE_HIGHCOUNT_DELAY * waitMult);
        } else {
            task.wait(CUBE_MIDCOUNT_DELAY * waitMult);
        }
        const spawnableState = getRandomSpawnableState();
        const key = CUBE_TYPES.Find(spawnableState.GetCubeType());
        if (key !== undefined) {
            spawnCubeAt(key, spawnableState, new CFrame(math.random(-20, 20), 25, math.random(-20, 20)));
        }
    }
}
