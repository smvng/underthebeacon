import "server/ServerImporter";
import { spawnCubeAt, getRandomSpawnableKey } from "./CubeSpawner";
import { checkCubeModels } from "shared/cube/CubeModel";
import { FOLDER_CUBE_MODELS } from "./ServerFolders";

checkCubeModels(FOLDER_CUBE_MODELS);

while (true) {
    task.wait(3);
    const spawnable = getRandomSpawnableKey();
    spawnCubeAt(spawnable.Name(), spawnable.Get().NewDefaultState(), new CFrame(0, 5, 0));
}
