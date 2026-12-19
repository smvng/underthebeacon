import { CubeProperties } from "./CubeProperties";

class Cube {
    protected properties: CubeProperties;
    GetProperties(): CubeProperties {
        return this.properties;
    }

    NewDefaultState(): CubeState {
        return new CubeState(this);
    }

    NewSpawnableState(): CubeState {
        return this.NewDefaultState();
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
