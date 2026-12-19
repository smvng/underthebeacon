import { RegistryKey } from "shared/Registries";
import { CubeProperties } from "./CubeProperties";

class Cube {
    protected properties: CubeProperties;
    getProperties(): CubeProperties {
        return this.properties;
    }

    newDefaultState(): CubeState {
        return new CubeState(this);
    }

    newSpawnableState(): CubeState {
        return this.newDefaultState();
    }

    constructor(properties: CubeProperties) {
        this.properties = properties;
    }
}

class CubeState {
    protected cube: Cube;

    constructor(cube: Cube) {
        this.cube = cube;
    }
}

export { Cube, CubeState };
