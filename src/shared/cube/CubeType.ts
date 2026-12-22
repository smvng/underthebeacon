import { Living } from "shared/Living";
import { ICubeProperties, DEFAULT_CUBE_PROPERTIES } from "./ICubeProperties";
import { Codec } from "shared/encoding/Codec";

class CubeType {
    protected properties: ICubeProperties;
    GetProperties(): ICubeProperties {
        return this.properties;
    }

    NewDefaultState(): CubeState {
        return new CubeState(this);
    }

    GroundTick(cubeState: CubeState): void {
        print("on the ground tick");
    }

    HoldTick(holder: Living, cubeState: CubeState): void {
        print("something is holding tick");
    }

    OnUse(holder: Living, cubeState: CubeState, useOnPos: Vector3 | undefined): void {
        print("used");
    }

    constructor(properties: Partial<ICubeProperties>) {
        const resolved = { ...DEFAULT_CUBE_PROPERTIES, ...properties };
        this.properties = resolved;
    }

    Is(otherCubeType: CubeType): boolean {
        return this === otherCubeType;
    }
}

class CubeState {
    protected codec: CubeStateCodec;
    protected cubeType: CubeType;
    protected durability: number = 0;
    protected cooldownStart: number = 0;
    protected cooldownEnd: number = 0;
    protected nextGroundTick: number = 0;
    protected nextHoldTick: number = 0;

    constructor(cubeType: CubeType) {
        this.cubeType = cubeType;
        const properties = this.cubeType.GetProperties();
        const maxDurability = properties.maxDurability;
        if (maxDurability !== undefined) {
            this.durability = maxDurability;
        }
        this.codec = new CubeStateCodec(this);
    }

    GetCubeType(): CubeType {
        return this.cubeType;
    }

    GetDurability(): number {
        return this.durability;
    }

    SetDurability(durability: number): void {
        this.durability = durability;
    }

    Damage(by: number): void {
        this.durability = math.max(0, this.durability - by);
    }

    GetCooldownDonePercent(): number {
        return 0.5; // FIXME:fix this
    }

    GetCooldownEnd(): number {
        return this.cooldownEnd;
    }

    SetOnCooldown(startTime: number, endTime: number): void {
        this.cooldownStart = startTime;
        this.cooldownEnd = endTime;
    }

    GetNextGroundTickTime(): number {
        return this.nextGroundTick;
    }

    GetNextHoldTickTime(): number {
        return this.nextHoldTick;
    }
}

class CubeStateCodec extends Codec<CubeState> {
    EncodeFromSelf(): string {
        return "";
    }

    DecodeToSelf(data: string): void {
        this.item.SetDurability(77); // TODO:implement actual decoding
    }
}

export { CubeType, CubeState };
