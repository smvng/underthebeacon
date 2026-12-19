import { CubeState } from "shared/cube/Cube";
import { Hashable } from "shared/Hashable";

interface Recipe<T extends Hashable> {
    outputname: string;
    outputstate: CubeState;

    Matches(recipeinput: T): boolean;
}

export { Recipe };
