import { COMBINING } from "../RecipeRegistry";
import { TwoIngridientRecipe } from "../TwoIngridientRecipe";
import { RegistryKey } from "shared/Registries";
import { CubeType, CubeState } from "shared/cube/CubeType";
import * as AllCubes from "shared/cube/CubeTypes";

function fromkeyswithstate(
    output: RegistryKey<CubeType>,
    outputstate: CubeState,
    ing1: RegistryKey<CubeType>,
    ing2: RegistryKey<CubeType>
) {
    COMBINING.Register(output.Name(), new TwoIngridientRecipe(ing1.Name(), ing2.Name(), output.Name(), outputstate));
}

function fromkeys(output: RegistryKey<CubeType>, ing1: RegistryKey<CubeType>, ing2: RegistryKey<CubeType>) {
    fromkeyswithstate(output, output.Get().NewDefaultState(), ing1, ing2);
}

print("Registering Combining Recipes");

fromkeys(AllCubes.WOOD_CUBE, AllCubes.TEST_CUBE, AllCubes.TEST_CUBE);
fromkeys(AllCubes.STONE_CUBE, AllCubes.TEST_CUBE, AllCubes.DIRT_CUBE);
fromkeys(AllCubes.FORGE_CUBE, AllCubes.IRON_CUBE, AllCubes.GOLD_CUBE);
