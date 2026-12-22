import { CmdrTypeDefintion } from "shared/cmdr/Cmdr";
import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";

const Cube: CmdrTypeDefintion = (registry) => {
    const entries = CUBE_TYPES.GetKeys().map((key) => key.Id());
    const cubeType = registry.Cmdr.Util.MakeEnumType("cube", entries);
    registry.RegisterType("cube", cubeType);
};

export = Cube;
