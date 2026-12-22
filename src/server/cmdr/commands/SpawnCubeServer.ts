import { spawnCubeAt } from "server/CubeHandler";
import { CmdrCommand } from "shared/cmdr/Cmdr";
import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";

const SpawnCubeServer: CmdrCommand = (ctx, tospawn) => {
    if (!typeIs(tospawn, "string")) {
        return "tospawn argument has incorrect value type";
    }
    const humanoidRootPart = ctx.Executor.Character?.FindFirstChild("HumanoidRootPart") as BasePart;
    if (humanoidRootPart === undefined) {
        return "executor has no humanoidrootpart";
    }
    const spawnCframe = humanoidRootPart.CFrame;
    const cubeKey = CUBE_TYPES.Get(tospawn);
    if (cubeKey === undefined) {
        return `Cube "${tospawn}" not found`;
    }
    spawnCubeAt(cubeKey, cubeKey.Get().NewDefaultState(), spawnCframe);
    return `Spawned cube ${tospawn} at your location`;
};

export = SpawnCubeServer;
