const StringHashLimit = 512;

function stringHash(value: string): number {
    let res = 0;
    for (let i = 0; i < value.size() / 2; i += 2) {
        const v = string.byte(value.sub(i + 1, i + 1))[0];
        if (!typeIs(v, "number")) {
            res += 4;
        } else {
            res += v;
        }
    }
    return res % StringHashLimit;
}

interface Hashable {
    Hash(): number;
}

export { Hashable, stringHash };
