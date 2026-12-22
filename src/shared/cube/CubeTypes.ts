import { CUBE_TYPES } from "./CubeTypeRegistry";
import { CubeType } from "./CubeType";
import { newSword } from "./cubes/MeleeCubeType";
import { EffectCubeType } from "./cubes/EffectCubeType";

print("Registering Cubes");

// this should prob be done with export const ALLCUBES = {TEST_CUBE: ...};
export const TEST_CUBE = CUBE_TYPES.Register("Test Cube", new CubeType({}));
//-//-//-// ice //-//-//-//
export const ICE_CUBE = CUBE_TYPES.Register("Ice Cube", new CubeType({}));
export const WATER_CUBE = CUBE_TYPES.Register("Water Cube", new CubeType({}));
export const GLACIER_CUBE = CUBE_TYPES.Register("Glacier Cube", new EffectCubeType({}, { effectLevel: 1 }));
//-//-//-// wood //-//-//-//
export const WOOD_CUBE = CUBE_TYPES.Register("Wood Cube", new CubeType({}));
export const PLATFORM = CUBE_TYPES.Register("Platform", new CubeType({}));
//-//-//-// stone //-//-//-//
export const STONE_CUBE = CUBE_TYPES.Register("Stone Cube", new CubeType({}));
export const LAVA_CUBE = CUBE_TYPES.Register("Lava Cube", new EffectCubeType({}, { effectLevel: 1 }));
export const COOLED_LAVA_CUBE = CUBE_TYPES.Register("Cooled Lava Cube", new CubeType({}));
//-//-//-// dirt //-//-//-//
export const DIRT_CUBE = CUBE_TYPES.Register("Dirt Cube", new CubeType({}));
export const FORGE_CUBE = CUBE_TYPES.Register("Forge Cube", new CubeType({}));
export const POWERPLATE_CUBE = CUBE_TYPES.Register("Powerplate Cube", new CubeType({}));
export const GOLDPOWER_CUBE = CUBE_TYPES.Register("Goldpower Cube", new CubeType({}));
export const GOLDPLATE_CUBE = CUBE_TYPES.Register("Goldplate Cube", new CubeType({}));
export const ALLOYED_CUBE = CUBE_TYPES.Register("Alloyed Cube", new CubeType({}));
export const ENRICHMENT_CUBE = CUBE_TYPES.Register("Enrichment Cube", new CubeType({}));
//-//-//-// colored cubes //-//-//-//
export const RED_CUBE = CUBE_TYPES.Register("Red Cube", new CubeType({})); // speed / damage
export const ENRICHED_RED_CUBE = CUBE_TYPES.Register("Enriched Red Cube", new CubeType({}));
export const GREEN_CUBE = CUBE_TYPES.Register("Green Cube", new CubeType({})); // regen / life
export const ENRICHED_GREEN_CUBE = CUBE_TYPES.Register("Enriched Green Cube", new CubeType({}));
export const BLUE_CUBE = CUBE_TYPES.Register("Blue Cube", new CubeType({})); // float / range
export const ENRICHED_BLUE_CUBE = CUBE_TYPES.Register("Enriched Blue Cube", new CubeType({}));
//-//-//-// melee //-//-//-//
export const COPPER_CUBE = CUBE_TYPES.Register("Copper Cube", new CubeType({}));
export const POWER_CUBE = CUBE_TYPES.Register("Power Cube", new CubeType({}));
export const BLADE_CUBE = CUBE_TYPES.Register("Blade Cube", new CubeType({}));
export const COIL = CUBE_TYPES.Register("Coil", new CubeType({}));
// coils
// swords
export const COPPER_SWORD = CUBE_TYPES.Register("Copper Sword", newSword(225));
//-//-//-// engineer //-//-//-//
export const IRON_CUBE = CUBE_TYPES.Register("Iron Cube", new CubeType({}));
export const PLATE_CUBE = CUBE_TYPES.Register("Plate Cube", new CubeType({}));
export const KIT_CUBE = CUBE_TYPES.Register("Kit Cube", new CubeType({}));
// sentry
export const SENTRY_KIT = CUBE_TYPES.Register("Sentry Kit", new CubeType({}));
export const SPEEDY_SENTRY = CUBE_TYPES.Register("Speedy Sentry", new CubeType({}));
export const RANGED_SENTRY = CUBE_TYPES.Register("Ranged Sentry", new CubeType({}));
export const HEALING_SENTRY = CUBE_TYPES.Register("Healing Sentryit", new CubeType({}));
// coil disperser
export const COIL_DISPERSER_KIT = CUBE_TYPES.Register("Coil Disperser Kit", new CubeType({}));
export const SPEED_COIL_DISPERSER = CUBE_TYPES.Register("Speed Coil Disperser", new CubeType({}));
export const FLOAT_COIL_DISPERSER = CUBE_TYPES.Register("Float Coil Disperser", new CubeType({}));
export const REGENERATION_COIL_DISPERSER = CUBE_TYPES.Register("Regeneration Coil Disperser", new CubeType({}));
//-//-//-// mage //-//-//-//
export const GOLD_CUBE = CUBE_TYPES.Register("Gold Cube", new CubeType({}));
export const WEALTH_CUBE = CUBE_TYPES.Register("Wealth Cube", new CubeType({}));
export const MAGIC_CUBE = CUBE_TYPES.Register("Magic Cube", new CubeType({}));
// staffs
export const COPPER_STAFF = CUBE_TYPES.Register("Copper Staff", new CubeType({}));
export const IRON_STAFF = CUBE_TYPES.Register("Iron Staff", new CubeType({}));
export const GOLD_STAFF = CUBE_TYPES.Register("Gold Staff", new CubeType({}));
