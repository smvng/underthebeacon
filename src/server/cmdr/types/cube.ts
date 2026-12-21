import { CmdrTypeDefintion } from "shared/Cmdr";
import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";

const Cube: CmdrTypeDefintion = (registry) => {
    const entries = CUBE_TYPES.GetKeys().map((key) => key.Name());
    print(entries);
    const cubeType = registry.Cmdr.Util.MakeEnumType("cube", entries); // FIXME: this doesnt work for some reason
    registry.RegisterType("cube", cubeType);
};

export = Cube;
