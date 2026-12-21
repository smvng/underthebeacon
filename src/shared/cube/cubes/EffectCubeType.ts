import { CubeProperties } from "../CubeProperties";
import { CubeType } from "../CubeType";

interface EffectCubeProperties {
    effectLevel: number;
}

const DEFAULT_EFFECT_CUBE_PROPERTIES: EffectCubeProperties = {
    effectLevel: 1
};

class EffectCubeType extends CubeType {
    protected effectProperties: EffectCubeProperties;

    constructor(properties: Partial<CubeProperties>, effectProperties: Partial<EffectCubeProperties>) {
        super(properties);
        this.effectProperties = { ...DEFAULT_EFFECT_CUBE_PROPERTIES, ...effectProperties };
    }
}

export { EffectCubeType, EffectCubeProperties, DEFAULT_EFFECT_CUBE_PROPERTIES };
