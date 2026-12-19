import { FOLDER_CUBE_MODELS } from "./ServerFolders";
import { FOLDER_CUBES } from "shared/SharedFolders";
import { CUBES } from "shared/cube/CubeRegistry";
import { Cube, CubeState } from "shared/cube/Cube";
import { RegistryKey } from "shared/Registries";
import { HttpService } from "@rbxts/services";

const ModelStates = new Map<string, CubeState>();

function getRandomSpawnableKey(): RegistryKey<Cube> {
    const spawnableCubes = CUBES.GetSpawnables();
    const i = math.random(0, spawnableCubes.size() - 1);
    const tospawn = spawnableCubes[i];
    return tospawn;
}

function spawnCubeAt(cubename: string, cubestate: CubeState, cframe: CFrame) {
    const model = FOLDER_CUBE_MODELS.FindFirstChild(cubename) as Model;
    if (model === undefined) {
        warn('Cube "' + cubename + '" has no model');
        return;
    }
    const newmodel = model.Clone();
    const id = HttpService.GenerateGUID(false);
    ModelStates.set(id, cubestate);
    newmodel.SetAttribute("stateid", id);
    newmodel.PivotTo(cframe);
    newmodel.Parent = FOLDER_CUBES;
}

export { spawnCubeAt, getRandomSpawnableKey };
