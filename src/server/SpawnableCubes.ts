import { CubeState } from "shared/cube/CubeType";
import * as AllCubes from "shared/cube/CubeTypes";

const SPAWNABLES: CubeState[] = [];

SPAWNABLES.push(AllCubes.TEST_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.WOOD_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.STONE_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.ICE_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.DIRT_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.RED_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.GREEN_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.BLUE_CUBE.Get().NewDefaultState());
// VV TODO:REMOVE VV
SPAWNABLES.push(AllCubes.COPPER_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.IRON_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.GOLD_CUBE.Get().NewDefaultState());

export { SPAWNABLES };
