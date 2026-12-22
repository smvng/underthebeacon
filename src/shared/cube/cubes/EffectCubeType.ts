import { ICubeProperties } from "../ICubeProperties";
import { CubeType } from "../CubeType";

interface IEffectCubeProperties {
    effectLevel: number;
}

const DEFAULT_EFFECT_CUBE_PROPERTIES: IEffectCubeProperties = {
    effectLevel: 1
};

class EffectCubeType extends CubeType {
    protected effectProperties: IEffectCubeProperties;

    constructor(properties: Partial<ICubeProperties>, effectProperties: Partial<IEffectCubeProperties>) {
        super(properties);
        this.effectProperties = { ...DEFAULT_EFFECT_CUBE_PROPERTIES, ...effectProperties };
    }
}

export { EffectCubeType, IEffectCubeProperties, DEFAULT_EFFECT_CUBE_PROPERTIES };
