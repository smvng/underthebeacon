class RegistryKey<T extends defined> {
    protected keyid: string;
    protected keyname: string;
    protected keyvalue: T;

    constructor(keyname: string, keyvalue: T) {
        this.keyid = keyname.lower().gsub(" ", "")[0];
        this.keyvalue = keyvalue;
        this.keyname = keyname;
    }

    Id(): string {
        return this.keyid;
    }

    Name(): string {
        return this.keyname;
    }

    Get(): T {
        return this.keyvalue;
    }
}

class Registry<T extends defined> {
    protected regname: string;
    protected regmap: Map<string, RegistryKey<T>> = new Map();
    protected values: RegistryKey<T>[] = [];

    constructor(regname: string) {
        this.regname = regname;
    }

    Register(name: string, value: T): RegistryKey<T> {
        const key = new RegistryKey<T>(name, value);
        this.regmap.set(key.Id(), key);
        this.values.push(key);
        return key;
    }

    /** this is pretty slow, use only if you really need to */
    Find(value: T): RegistryKey<T> | undefined {
        for (const [, key] of this.regmap) {
            if (value === key.Get()) {
                return key;
            }
        }
        return undefined;
    }

    Get(keyid: string): RegistryKey<T> | undefined {
        const v = this.regmap.get(keyid);
        if (v === undefined) {
            error(`"${keyid}" not found in registry ${this.regname}`);
        }
        return v;
    }

    GetKeys(): RegistryKey<T>[] {
        return this.values;
    }

    Name(): string {
        return this.regname;
    }
}

export { Registry, RegistryKey };
