import { DEVELOPER_USER_IDS } from "server/Auth";
import { FOLDER_SERVER_GENERATED, FOLDER_SERVER_PACKAGES } from "server/ServerPaths";
import { ICmdrServer } from "shared/cmdr/Cmdr";

const Commands = FOLDER_SERVER_GENERATED.WaitForChild("cmdr").WaitForChild("commands"); // /src/server/cmdr/commands
const Types = FOLDER_SERVER_GENERATED.WaitForChild("cmdr").WaitForChild("types"); // /src/server/cmdr/types
const CmdrModule = FOLDER_SERVER_PACKAGES.WaitForChild("Cmdr") as ModuleScript;

const PublicCommandGroups: string[] = ["DefaultUtil", "Help", "UserAlias"];

function initServerCmdr() {
    print(`Initializing Server Cmdr`);
    if (CmdrModule === undefined) {
        return;
    }
    const cmdr = require(CmdrModule) as ICmdrServer;
    cmdr.Registry.RegisterTypesIn(Types);
    cmdr.Registry.RegisterDefaultCommands();
    cmdr.Registry.RegisterCommandsIn(Commands);
    cmdr.Registry.RegisterHook("BeforeRun", (ctx) => {
        const player: Player = ctx.Executor;
        const group: string = ctx.Group;
        if (PublicCommandGroups.indexOf(group) !== -1) {
            return undefined;
        }
        if (DEVELOPER_USER_IDS.indexOf(player.UserId) !== -1) {
            return undefined;
        }
        return "Not authorized to use these commands!";
    });
}

export { initServerCmdr };
