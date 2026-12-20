import { CUBES } from "./CubeRegistry";
import { CubeProperties } from "./CubeProperties";
import { Cube } from "./Cube";
import { DamageHeldCube } from "./cubes/DamageHeldCube";
import { SwordCube } from "./cubes/SwordCube";

print("Registering Cubes");

// this should prob be done with export const ALLCUBES = {TEST_CUBE: ...};
export const TEST_CUBE = CUBES.Spawnable("Test Cube", new Cube(new CubeProperties().Immortal()));
export const WOOD_CUBE = CUBES.Spawnable("Wood Cube", new Cube(new CubeProperties()));
export const STONE_CUBE = CUBES.Spawnable("Stone Cube", new Cube(new CubeProperties()));
export const LAVA_CUBE = CUBES.Register("Lava Cube", new DamageHeldCube(new CubeProperties()));
export const DIRT_CUBE = CUBES.Register("Dirt Cube", new Cube(new CubeProperties()));
export const COPPER_CUBE = CUBES.Register("Copper Cube", new Cube(new CubeProperties()));
export const IRON_CUBE = CUBES.Register("Iron Cube", new Cube(new CubeProperties()));
export const GOLD_CUBE = CUBES.Register("Gold Cube", new Cube(new CubeProperties()));
export const FORGE_CUBE = CUBES.Register("Forge Cube", new Cube(new CubeProperties()));
export const COPPER_SWORD = CUBES.Register("Copper Sword", new SwordCube(new CubeProperties().MaxDurability(250)));
export const IRON_SWORD = CUBES.Register("Iron Sword", new SwordCube(new CubeProperties().MaxDurability(250)));
export const GOLD_SWORD = CUBES.Register("Gold Sword", new SwordCube(new CubeProperties().MaxDurability(250)));
