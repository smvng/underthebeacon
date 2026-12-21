import { CmdrCommand } from "shared/Cmdr";

const SpawnCubeServer: CmdrCommand = (ctx, tospawn) => {
    print(`${ctx.Executor.Name} requested to spawn cube by name ${tospawn}`);
    return `Spawned cube ${tospawn} at your location`;
};

export = SpawnCubeServer;
