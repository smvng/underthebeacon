import { Registry } from "shared/Registries";
import { Recipe } from "./Recipe";
import { OneIngridientRecipe, OneIngridientRecipeInput } from "./OneIngridientRecipe";
import { TwoIngridientRecipe, TwoIngridientRecipeInput } from "./TwoIngridientRecipe";
import { Hashable } from "shared/Hashable";

class RecipeRegistry<RI extends Hashable, R extends Recipe<RI>> extends Registry<R> {
    protected cache: Map<number, R | undefined> = new Map();

    findFirstMatch(recipeinput: RI): R | undefined {
        const hash = recipeinput.hash();
        const quickrecipe = this.cache.get(hash);
        if (quickrecipe !== undefined) {
            return quickrecipe;
        }
        for (const recipekey of this.values) {
            const recipe = recipekey.get();
            if (recipe.matches(recipeinput)) {
                this.cache.set(hash, recipe);
                return recipe;
            }
        }
        this.cache.set(hash, undefined);
        return undefined;
    }

    findAllMatches(recipeinput: RI): R[] {
        const recipelist: R[] = [];
        for (const recipekey of this.values) {
            const recipe = recipekey.get();
            if (recipe.matches(recipeinput)) {
                recipelist.push(recipe);
            }
        }
        return recipelist;
    }
}

const COMBINING = new RecipeRegistry<TwoIngridientRecipeInput, TwoIngridientRecipe>("COMBINING");
const FURNACE = new RecipeRegistry<OneIngridientRecipeInput, OneIngridientRecipe>("FURNACE");
const PRESS = new RecipeRegistry<OneIngridientRecipeInput, OneIngridientRecipe>("PRESS");

export { COMBINING, FURNACE, PRESS };
