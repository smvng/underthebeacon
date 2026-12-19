import "server/ServerImporter";
import { spawnCubeAt, getRandomSpawnableKey } from "./CubeSpawner";

while (true) {
    task.wait(3);
    const spawnable = getRandomSpawnableKey();
    spawnCubeAt(spawnable.name(), spawnable.get().newDefaultState(), new CFrame(0, 5, 0));
}
