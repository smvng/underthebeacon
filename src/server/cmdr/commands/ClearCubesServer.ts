import { destroyGroundCube } from "server/CubeHandler";
import { CmdrCommand } from "shared/cmdr/Cmdr";
import { FOLDER_WORLD_CUBES } from "shared/SharedPaths";

const ClearCubesServer: CmdrCommand = () => {
    let clearCount = 0;
    for (const cubeModel of FOLDER_WORLD_CUBES.GetChildren() as Model[]) {
        destroyGroundCube(cubeModel);
        clearCount += 1;
    }
    return `Cleared ${clearCount} cubes`;
};

export = ClearCubesServer;
