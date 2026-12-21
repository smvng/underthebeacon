import { CubeProperties } from "../CubeProperties";
import { CubeType } from "../CubeType";

interface MeleeCubeProperties {
    animation: Animation | undefined;
    hitboxOffset: Vector3;
    hitboxSize: Vector3;
}

const DEFAULT_MELEE_CUBE_PROPERTIES: MeleeCubeProperties = {
    animation: undefined,
    hitboxOffset: new Vector3(0, 0, 0.5),
    hitboxSize: new Vector3(5, 6, 6)
};

class MeleeCubeType extends CubeType {
    protected meleeProperties: MeleeCubeProperties;

    constructor(properties: Partial<CubeProperties>, meleeProperties: Partial<MeleeCubeProperties>) {
        super(properties);
        this.meleeProperties = { ...DEFAULT_MELEE_CUBE_PROPERTIES, ...meleeProperties };
    }
}

function newSword(maxDurability: number): MeleeCubeType {
    return new MeleeCubeType({ maxDurability: maxDurability }, {});
}

export { MeleeCubeType, MeleeCubeProperties, DEFAULT_MELEE_CUBE_PROPERTIES, newSword };
