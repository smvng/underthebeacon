import { RegistryKey } from "shared/Registries";
import { OneIngridientRecipe } from "../OneIngridientRecipe";
import { FURNACE } from "../RecipeRegistry";
import { Cube, CubeState } from "shared/cube/Cube";
import { AllCubes } from "shared/cube/Cubes";

function fromkeyswithstate(output: RegistryKey<Cube>, outputstate: CubeState, ing: RegistryKey<Cube>) {
    FURNACE.register(output.name(), new OneIngridientRecipe(ing.name(), output.name(), outputstate));
}

function fromkeys(output: RegistryKey<Cube>, ing: RegistryKey<Cube>) {
    fromkeyswithstate(output, output.get().newDefaultState(), ing);
}

print("Registering Furnace Recipes");

fromkeys(AllCubes.LAVA_CUBE, AllCubes.STONE_CUBE);
fromkeys(AllCubes.COPPER_CUBE, AllCubes.DIRT_CUBE);
fromkeys(AllCubes.IRON_CUBE, AllCubes.DIRT_CUBE);
fromkeys(AllCubes.GOLD_CUBE, AllCubes.DIRT_CUBE);
