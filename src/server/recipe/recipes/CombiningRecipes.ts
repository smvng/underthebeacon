import { COMBINING } from "../RecipeRegistry";
import { TwoIngridientRecipe } from "../TwoIngridientRecipe";
import { RegistryKey } from "shared/Registries";
import { Cube, CubeState } from "shared/cube/Cube";
import * as AllCubes from "shared/cube/Cubes";

function fromkeyswithstate(
    output: RegistryKey<Cube>,
    outputstate: CubeState,
    ing1: RegistryKey<Cube>,
    ing2: RegistryKey<Cube>
) {
    COMBINING.Register(output.Name(), new TwoIngridientRecipe(ing1.Name(), ing2.Name(), output.Name(), outputstate));
}

function fromkeys(output: RegistryKey<Cube>, ing1: RegistryKey<Cube>, ing2: RegistryKey<Cube>) {
    fromkeyswithstate(output, output.Get().NewDefaultState(), ing1, ing2);
}

print("Registering Combining Recipes");

fromkeys(AllCubes.STONE_CUBE, AllCubes.TEST_CUBE, AllCubes.DIRT_CUBE);
fromkeys(AllCubes.FORGE_CUBE, AllCubes.IRON_CUBE, AllCubes.GOLD_CUBE);
