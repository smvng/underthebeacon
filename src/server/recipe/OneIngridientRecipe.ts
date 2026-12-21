import { CubeState } from "shared/cube/CubeType";
import { Recipe } from "./Recipe";
import { Hashable, stringHash } from "shared/Hashable";

class OneIngridientRecipeInput implements Hashable {
    public ingname: string;

    constructor(ingname: string) {
        this.ingname = ingname;
    }

    Hash(): number {
        return stringHash(this.ingname);
    }
}

class OneIngridientRecipe implements Recipe<OneIngridientRecipeInput> {
    outputname: string;
    outputstate: CubeState;
    ingname: string;

    constructor(ingname: string, outputname: string, outputstate: CubeState) {
        this.outputname = outputname;
        this.outputstate = outputstate;
        this.ingname = ingname;
    }

    Matches(recipeinput: OneIngridientRecipeInput): boolean {
        return recipeinput.ingname === this.ingname;
    }
}

export { OneIngridientRecipe, OneIngridientRecipeInput };
