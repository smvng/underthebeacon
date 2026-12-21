import { CubeState } from "shared/cube/CubeType";
import { Recipe } from "./Recipe";
import { Hashable, stringHash } from "shared/Hashable";

class TwoIngridientRecipeInput implements Hashable {
    public ing1name: string;
    public ing2name: string;

    constructor(ing1name: string, ing2name: string) {
        this.ing1name = ing1name;
        this.ing2name = ing2name;
    }

    Hash(): number {
        return stringHash(this.ing1name + this.ing2name);
    }
}

class TwoIngridientRecipe implements Recipe<TwoIngridientRecipeInput> {
    outputname: string;
    outputstate: CubeState;
    ing1name: string;
    ing2name: string;

    constructor(ing1name: string, ing2name: string, outputname: string, outputstate: CubeState) {
        this.outputname = outputname;
        this.outputstate = outputstate;
        this.ing1name = ing1name;
        this.ing2name = ing2name;
    }

    Matches(recipeinput: TwoIngridientRecipeInput): boolean {
        return (
            (recipeinput.ing1name === this.ing1name && recipeinput.ing2name === this.ing2name) ||
            (recipeinput.ing1name === this.ing2name && recipeinput.ing2name === this.ing1name)
        );
    }
}

export { TwoIngridientRecipe, TwoIngridientRecipeInput };
