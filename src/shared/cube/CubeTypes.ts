import { CUBE_TYPES } from "./CubeTypeRegistry";
import { CubeType } from "./CubeType";
import { newSword } from "./cubes/MeleeCubeType";
import { EffectCubeType } from "./cubes/EffectCubeType";

print("Registering Cubes");

// this should prob be done with export const ALLCUBES = {TEST_CUBE: ...};
export const TEST_CUBE = CUBE_TYPES.Register("Test Cube", new CubeType({ groundTickSpeed: 1 }));
// colored cubes
export const RED_CUBE = CUBE_TYPES.Register("Red Cube", new CubeType({}));
// ice/water
export const ICE_CUBE = CUBE_TYPES.Register("Ice Cube", new CubeType({}));
export const WATER_CUBE = CUBE_TYPES.Register("Water Cube", new CubeType({}));
export const GLACIER_CUBE = CUBE_TYPES.Register("Glacier Cube", new EffectCubeType({}, { effectLevel: 1 }));
// wood
export const WOOD_CUBE = CUBE_TYPES.Register("Wood Cube", new CubeType({}));
// stone
export const STONE_CUBE = CUBE_TYPES.Register("Stone Cube", new CubeType({}));
export const LAVA_CUBE = CUBE_TYPES.Register("Lava Cube", new EffectCubeType({}, { effectLevel: 1 }));
export const COOLED_LAVA_CUBE = CUBE_TYPES.Register("Cooled Lava Cube", new CubeType({}));
// dirt
export const DIRT_CUBE = CUBE_TYPES.Register("Dirt Cube", new CubeType({}));
export const FORGE_CUBE = CUBE_TYPES.Register("Forge Cube", new CubeType({}));
export const GOLDPLATE_CUBE = CUBE_TYPES.Register("Goldplate Cube", new CubeType({}));
// copper
export const COPPER_CUBE = CUBE_TYPES.Register("Copper Cube", new CubeType({}));
export const COPPER_SWORD = CUBE_TYPES.Register("Copper Sword", newSword(250));
// iron
export const IRON_CUBE = CUBE_TYPES.Register("Iron Cube", new CubeType({}));
export const PLATE_CUBE = CUBE_TYPES.Register("Plate Cube", new CubeType({}));
export const IRON_SWORD = CUBE_TYPES.Register("Iron Sword", newSword(325));
// gold
export const GOLD_CUBE = CUBE_TYPES.Register("Gold Cube", new CubeType({}));
export const WEALTH_CUBE = CUBE_TYPES.Register("Wealth Cube", new CubeType({}));
export const GOLD_SWORD = CUBE_TYPES.Register("Gold Sword", newSword(475));
