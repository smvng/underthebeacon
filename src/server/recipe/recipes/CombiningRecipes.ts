import { COMBINING } from "../RecipeRegistry";
import { TwoIngridientRecipe } from "../TwoIngridientRecipe";
import { AllCubes } from "shared/cube/Cubes";
import { RegistryKey } from "shared/Registries";
import { Cube, CubeState } from "shared/cube/Cube";

function fromkeyswithstate(
    output: RegistryKey<Cube>,
    outputstate: CubeState,
    ing1: RegistryKey<Cube>,
    ing2: RegistryKey<Cube>,
) {
    COMBINING.register(output.name(), new TwoIngridientRecipe(ing1.name(), ing2.name(), output.name(), outputstate));
}

function fromkeys(output: RegistryKey<Cube>, ing1: RegistryKey<Cube>, ing2: RegistryKey<Cube>) {
    fromkeyswithstate(output, output.get().newDefaultState(), ing1, ing2);
}

print("Registering Combining Recipes");

fromkeys(AllCubes.STONE_CUBE, AllCubes.TEST_CUBE, AllCubes.DIRT_CUBE);
fromkeys(AllCubes.FORGE_CUBE, AllCubes.IRON_CUBE, AllCubes.GOLD_CUBE);
