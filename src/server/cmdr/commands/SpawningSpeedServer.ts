import { Workspace } from "@rbxts/services";
import { CUBE_SPAWN_SPEED_MULT_ATTR } from "server/CubeHandler";
import { CmdrCommand } from "shared/cmdr/Cmdr";

const SpawningSpeedServer: CmdrCommand = (ctx, speedmult) => {
    if (!typeIs(speedmult, "number")) {
        return "speedmult is not a number";
    }
    const clampedspeedmult = math.clamp(speedmult, 0.001, 100);
    Workspace.SetAttribute(CUBE_SPAWN_SPEED_MULT_ATTR, clampedspeedmult);
    return `Set spawning speed multiplier to ${clampedspeedmult}`;
};

export = SpawningSpeedServer;
