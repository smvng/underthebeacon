import { RegistryKey } from "shared/Registries";
import { OneIngridientRecipe } from "../OneIngridientRecipe";
import { FURNACE } from "../RecipeRegistry";
import { CubeType, CubeState } from "shared/cube/CubeType";
import * as AllCubes from "shared/cube/CubeTypes";

function fromkeyswithstate(output: RegistryKey<CubeType>, outputstate: CubeState, ing: RegistryKey<CubeType>) {
    FURNACE.Register(output.Name(), new OneIngridientRecipe(ing.Name(), output.Name(), outputstate));
}

function fromkeys(output: RegistryKey<CubeType>, ing: RegistryKey<CubeType>) {
    fromkeyswithstate(output, output.Get().NewDefaultState(), ing);
}

print("Registering Furnace Recipes");

fromkeys(AllCubes.LAVA_CUBE, AllCubes.STONE_CUBE);
fromkeys(AllCubes.COPPER_CUBE, AllCubes.DIRT_CUBE);
fromkeys(AllCubes.IRON_CUBE, AllCubes.DIRT_CUBE);
fromkeys(AllCubes.GOLD_CUBE, AllCubes.DIRT_CUBE);
