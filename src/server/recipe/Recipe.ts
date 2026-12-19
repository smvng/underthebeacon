import { CubeState } from "shared/cube/Cube";

interface Recipe<T extends defined> {
    outputname: string;
    outputstate: CubeState;

    matches(recipeinput: T): boolean
}

export { Recipe }