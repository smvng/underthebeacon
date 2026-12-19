import { CUBES } from "./CubeRegistry";
import { CubeProperties } from "./CubeProperties";
import { Cube } from "./Cube";
import { DamageHeldCube } from "./cubes/DamageHeldCube";
import { SwordCube } from "./cubes/SwordCube";

print("Registering Cubes")

export namespace AllCubes {
    export const TEST_CUBE = CUBES.Spawnable("Test Cube", new Cube(
        new CubeProperties().Immortal()
    ))
    export const WOOD_CUBE = CUBES.Spawnable("Wood Cube", new Cube(
        new CubeProperties()
    ))
    export const STONE_CUBE = CUBES.Spawnable("Stone Cube", new Cube(
        new CubeProperties()
    ))
    export const LAVA_CUBE = CUBES.register("Lava Cube", new DamageHeldCube(
        new CubeProperties()
    ))
    export const DIRT_CUBE = CUBES.register("Dirt Cube", new Cube(
        new CubeProperties()
    ))
    export const COPPER_CUBE = CUBES.register("Copper Cube", new Cube(
        new CubeProperties()
    ))
    export const IRON_CUBE = CUBES.register("Iron Cube", new Cube(
        new CubeProperties()
    ))
    export const GOLD_CUBE = CUBES.register("Gold Cube", new Cube(
        new CubeProperties()
    ))
    export const FORGE_CUBE = CUBES.register("Forge Cube", new Cube(
        new CubeProperties()
    ))
    export const COPPER_SWORD = CUBES.register("Copper Sword", new SwordCube(
        new CubeProperties().MaxDurability(250)
    ))
    export const IRON_SWORD = CUBES.register("Iron Sword", new SwordCube(
        new CubeProperties().MaxDurability(250)
    ))
    export const GOLD_SWORD = CUBES.register("Gold Sword", new SwordCube(
        new CubeProperties().MaxDurability(250)
    ))
}