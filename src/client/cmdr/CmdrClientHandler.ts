import { ReplicatedStorage } from "@rbxts/services";
import { ICmdrClient } from "shared/cmdr/Cmdr";

function initClientCmdr() {
    const cmdrModule = ReplicatedStorage.WaitForChild("ICmdrClient", 15) as ModuleScript;
    if (cmdrModule === undefined) {
        return;
    }
    const cmdr = require(cmdrModule) as ICmdrClient;
    cmdr.SetActivationKeys([Enum.KeyCode.F2]);
}

export { initClientCmdr };
