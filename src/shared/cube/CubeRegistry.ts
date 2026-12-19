import { Registry, RegistryKey } from "shared/Registries";
import { Cube } from "./Cube";

class CubeRegistry extends Registry<Cube> {
    protected spawnables: RegistryKey<Cube>[] = [];

    getSpawnables(): RegistryKey<Cube>[] {
        return this.spawnables;
    }

    Spawnable(name: string, cube: Cube): RegistryKey<Cube> {
        const c = super.register(name, cube);
        this.spawnables.push(c);
        return c;
    }
}

const CUBES = new CubeRegistry("CUBES");

export { CUBES };
