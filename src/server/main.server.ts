import "server/ServerImporter";
import { checkCubeModels } from "server/CubeModel";
import { Players, RunService } from "@rbxts/services";
import { startAsGame, startAsTutorial } from "./GameHandler";

checkCubeModels();

if (RunService.IsRunMode()) {
    startAsGame();
} else {
    Players.PlayerAdded.Once((player) => {
        const joinData = player.GetJoinData();
        const teleportData = joinData.TeleportData;
        if (teleportData === undefined) {
            startAsGame();
        } else {
            startAsTutorial();
        }
    });
}
