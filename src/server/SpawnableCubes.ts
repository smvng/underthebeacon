import { CubeState } from "shared/cube/CubeType";
import * as AllCubes from "shared/cube/CubeTypes";

const SPAWNABLES: CubeState[] = [];

SPAWNABLES.push(AllCubes.TEST_CUBE.Get().NewDefaultState());
SPAWNABLES.push(AllCubes.WOOD_CUBE.Get().NewDefaultState());

export { SPAWNABLES };
