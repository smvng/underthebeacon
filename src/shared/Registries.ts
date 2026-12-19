class RegistryKey<T extends defined> {
    protected keyname: string;
    protected keyvalue: T;

    constructor(keyname: string, keyvalue: T) {
        this.keyname = keyname;
        this.keyvalue = keyvalue;
    }

    name(): string {
        return this.keyname;
    }

    get(): T {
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

    register(name: string, value: T): RegistryKey<T> {
        const key = new RegistryKey<T>(name, value);
        this.regmap.set(name, key);
        this.values.push(key);
        return key;
    }

    get(name: string): RegistryKey<T> {
        const v = this.regmap.get(name);
        if (v === undefined) {
            error(name + " not found in registry " + this.regname);
        }
        return v;
    }

    getAll(): RegistryKey<T>[] {
        return this.values;
    }

    name(): string {
        return this.regname;
    }
}

export { Registry, RegistryKey };
