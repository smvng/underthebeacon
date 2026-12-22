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

fromkeys(AllCubes.FORGE_CUBE, AllCubes.COPPER_CUBE, AllCubes.IRON_CUBE);
fromkeys(AllCubes.FORGE_CUBE, AllCubes.COPPER_CUBE, AllCubes.GOLD_CUBE);
fromkeys(AllCubes.FORGE_CUBE, AllCubes.IRON_CUBE, AllCubes.GOLD_CUBE);
fromkeys(AllCubes.POWER_CUBE, AllCubes.FORGE_CUBE, AllCubes.COPPER_CUBE);
fromkeys(AllCubes.PLATE_CUBE, AllCubes.FORGE_CUBE, AllCubes.IRON_CUBE);
fromkeys(AllCubes.WEALTH_CUBE, AllCubes.FORGE_CUBE, AllCubes.GOLD_CUBE);
fromkeys(AllCubes.POWERPLATE_CUBE, AllCubes.POWER_CUBE, AllCubes.PLATE_CUBE);
fromkeys(AllCubes.GOLDPOWER_CUBE, AllCubes.POWER_CUBE, AllCubes.WEALTH_CUBE);
fromkeys(AllCubes.GOLDPLATE_CUBE, AllCubes.PLATE_CUBE, AllCubes.WEALTH_CUBE);
fromkeys(AllCubes.ALLOYED_CUBE, AllCubes.POWERPLATE_CUBE, AllCubes.WEALTH_CUBE);
fromkeys(AllCubes.ALLOYED_CUBE, AllCubes.GOLDPOWER_CUBE, AllCubes.PLATE_CUBE);
fromkeys(AllCubes.ALLOYED_CUBE, AllCubes.GOLDPLATE_CUBE, AllCubes.POWER_CUBE);
fromkeys(AllCubes.ENRICHMENT_CUBE, AllCubes.ALLOYED_CUBE, AllCubes.COOLED_LAVA_CUBE);
//-//-//-// coils //-//-//-//
fromkeys(AllCubes.COIL, AllCubes.FORGE_CUBE, AllCubes.POWER_CUBE);
//-//-//-// melee //-//-//-//
fromkeys(AllCubes.BLADE_CUBE, AllCubes.COPPER_CUBE, AllCubes.POWER_CUBE);
//-//-//-// engineer //-//-//-//
fromkeys(AllCubes.KIT_CUBE, AllCubes.IRON_CUBE, AllCubes.PLATE_CUBE);
//-//-//-// mage //-//-//-//
fromkeys(AllCubes.MAGIC_CUBE, AllCubes.GOLD_CUBE, AllCubes.WEALTH_CUBE);
