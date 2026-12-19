class CubeProperties {
    protected immortal: boolean = false;
    Immortal(): CubeProperties {
        this.immortal = true;
        return this;
    }
    IsImmortal(): boolean {
        return this.immortal;
    }

    protected maxDurability: number = 0;
    MaxDurability(maxDurability: number): CubeProperties {
        this.maxDurability = maxDurability;
        return this;
    }
    GetMaxDurability(): number {
        return this.maxDurability;
    }
    IsDamageable(): boolean {
        return this.maxDurability === 0;
    }
}

export { CubeProperties };
