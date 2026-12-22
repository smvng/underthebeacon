import { ServerScriptService } from "@rbxts/services";
import { CmdrServer } from "shared/cmdr/Cmdr";

const Generated = ServerScriptService.WaitForChild("server_generated"); // /src/server
const Commands = Generated.WaitForChild("cmdr").WaitForChild("commands"); // /src/server/cmdr/commands
const Types = Generated.WaitForChild("cmdr").WaitForChild("types"); // /src/server/cmdr/types
const Packages = ServerScriptService.WaitForChild("server_packages");
const CmdrModule = Packages.WaitForChild("Cmdr") as ModuleScript;

const PublicCommandGroups: string[] = ["DefaultUtil", "Help", "UserAlias"];
const DeveloperUserIds: number[] = [3798347441];

function initServerCmdr() {
    print(`Initializing Server Cmdr`);
    if (CmdrModule === undefined) {
        return;
    }
    const cmdr = require(CmdrModule) as CmdrServer;
    cmdr.Registry.RegisterTypesIn(Types);
    cmdr.Registry.RegisterDefaultCommands();
    cmdr.Registry.RegisterCommandsIn(Commands);
    cmdr.Registry.RegisterHook("BeforeRun", (ctx) => {
        const player: Player = ctx.Executor;
        const group: string = ctx.Group;
        if (PublicCommandGroups.indexOf(group) !== -1) {
            return undefined;
        }
        if (DeveloperUserIds.indexOf(player.UserId) !== -1) {
            return undefined;
        }
        return "Must be a Developer to use these commands!";
    });
}

export { initServerCmdr };
