import { ReplicatedStorage } from "@rbxts/services";
import { CmdrClient } from "shared/cmdr/Cmdr";

const CmdrModule = ReplicatedStorage.WaitForChild("CmdrClient") as ModuleScript;

function initClientCmdr() {
    if (CmdrModule === undefined) {
        return;
    }
    const cmdr = require(CmdrModule) as CmdrClient;
    cmdr.SetActivationKeys([Enum.KeyCode.F2]);
}

export { initClientCmdr };
