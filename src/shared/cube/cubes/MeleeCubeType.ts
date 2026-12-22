import { ICubeProperties } from "../ICubeProperties";
import { CubeType } from "../CubeType";

interface IMeleeCubeProperties {
    animation: Animation | undefined;
    hitboxOffset: Vector3;
    hitboxSize: Vector3;
}

const DEFAULT_MELEE_CUBE_PROPERTIES: IMeleeCubeProperties = {
    animation: undefined,
    hitboxOffset: new Vector3(0, 0, 0.5),
    hitboxSize: new Vector3(5, 6, 6)
};

class MeleeCubeType extends CubeType {
    protected meleeProperties: IMeleeCubeProperties;

    constructor(properties: Partial<ICubeProperties>, meleeProperties: Partial<IMeleeCubeProperties>) {
        super(properties);
        this.meleeProperties = { ...DEFAULT_MELEE_CUBE_PROPERTIES, ...meleeProperties };
    }
}

function newSword(maxDurability: number): MeleeCubeType {
    return new MeleeCubeType({ maxDurability: maxDurability }, {});
}

export { MeleeCubeType, IMeleeCubeProperties, DEFAULT_MELEE_CUBE_PROPERTIES, newSword };
