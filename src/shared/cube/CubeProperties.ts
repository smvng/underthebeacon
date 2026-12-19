class CubeProperties {
    protected immortal: boolean = false;
    Immortal(): CubeProperties {
        this.immortal = true;
        return this;
    }
    isImmortal(): boolean {
        return this.immortal;
    }

    protected maxDurability: number = 0;
    MaxDurability(maxDurability: number): CubeProperties {
        this.maxDurability = maxDurability;
        return this;
    }
    getMaxDurability(): number {
        return this.maxDurability;
    }
    isDamageable(): boolean {
        return this.maxDurability === 0;
    }
}

export { CubeProperties };
