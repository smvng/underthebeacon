import { Registry } from "shared/Registries";
import { CubeType } from "./CubeType";

const CUBE_TYPES = new Registry<CubeType>("CUBE_TYPES");

export { CUBE_TYPES };
