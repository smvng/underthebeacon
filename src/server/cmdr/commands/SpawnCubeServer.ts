import { spawnCubeAt } from "server/CubeHandler";
import { CmdrCommand } from "shared/cmdr/Cmdr";
import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";

const SpawnCubeServer: CmdrCommand = (ctx, tospawn, count) => {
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
    const spawnCount = typeIs(count, "number") ? math.clamp(count, 1, 50) : 1;
    for (let i = 0; i < spawnCount; i++) {
        spawnCubeAt(cubeKey, cubeKey.Get().NewDefaultState(), spawnCframe);
    }
    return `Spawned ${spawnCount} cubes ${tospawn}`;
};

export = SpawnCubeServer;
