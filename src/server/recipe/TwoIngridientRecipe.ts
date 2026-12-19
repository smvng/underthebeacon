import { CubeState } from "shared/cube/Cube";
import { Recipe } from "./Recipe";

class TwoIngridientRecipeInput {
    public ing1name: string;
    public ing2name: string;

    constructor(ing1name: string, ing2name: string) {
        this.ing1name = ing1name;
        this.ing2name = ing2name;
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

    matches(recipeinput: TwoIngridientRecipeInput): boolean {
        return (recipeinput.ing1name === this.ing1name && recipeinput.ing2name === this.ing2name)
            || (recipeinput.ing1name === this.ing2name && recipeinput.ing2name === this.ing1name);
    }
}

export { TwoIngridientRecipe, TwoIngridientRecipeInput }