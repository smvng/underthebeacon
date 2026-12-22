import "server/ServerImporter";
import { checkAndFixCubeModels, CUBE_COLLISION_GROUP } from "server/CubeModel";
import { PhysicsService, Players, RunService } from "@rbxts/services";
import { startAsGame } from "./GameHandler";
import { OWNER_USER_ID } from "./Auth";

print(`Initializing /src/server/main.server.ts`);

// eslint-disable-next-line
const PLAYER_COLLISION_GROUP = "PlayerCollisionGroup";
PhysicsService.RegisterCollisionGroup(PLAYER_COLLISION_GROUP);
PhysicsService.RegisterCollisionGroup(CUBE_COLLISION_GROUP);

PhysicsService.CollisionGroupSetCollidable(PLAYER_COLLISION_GROUP, CUBE_COLLISION_GROUP, false);

Players.PlayerAdded.Connect((player) => {
    player.CharacterAdded.Connect((character) => {
        character.GetDescendants().forEach((descendant) => {
            if (descendant.IsA("BasePart")) {
                descendant.CollisionGroup = PLAYER_COLLISION_GROUP;
            }
        });
    });
});

checkAndFixCubeModels();

if (RunService.IsRunMode()) {
    startAsGame(`${OWNER_USER_ID}#1`);
} else {
    Players.PlayerAdded.Once((player) => {
        const joinData = player.GetJoinData();
        const teleportData = joinData.TeleportData;
        if (teleportData === undefined) {
            if (game.PrivateServerOwnerId !== 0) {
                startAsGame(`${game.PrivateServerOwnerId}#1`);
            } else {
                startAsGame(`${player.UserId}#1`);
            }
        } else {
            //startAsTutorial();
            print("has custom teleport data");
        }
    });
}

print(`Initialized /src/server/main.server.ts`);
