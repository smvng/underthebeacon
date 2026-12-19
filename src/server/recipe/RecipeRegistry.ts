import { Registry } from "shared/Registries";
import { Recipe } from "./Recipe";
import { OneIngridientRecipe, OneIngridientRecipeInput } from "./OneIngridientRecipe";
import { TwoIngridientRecipe, TwoIngridientRecipeInput } from "./TwoIngridientRecipe";

class RecipeRegistry<RI extends defined, R extends Recipe<RI>> extends Registry<R> {
    protected cache: Map<RI, R | undefined> = new Map();

    findMatch(recipeinput: RI): R | undefined {
        const quickrecipe = this.cache.get(recipeinput);
        if (quickrecipe !== undefined) {
            return quickrecipe;
        }
        for (const recipekey of this.values) {
            const recipe = recipekey.get();
            if (recipe.matches(recipeinput)) {
                return recipe;
            }
        }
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

export { COMBINING, FURNACE, PRESS }