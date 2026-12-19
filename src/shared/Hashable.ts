const StringHashLimit = 512;

function stringHash(value: string): number {
    let res = 0;
    for (let i = 0; i < value.size() / 2; i += 2) {
        res += string.byte(value.sub(i, i))[0];
    }
    return res % StringHashLimit;
}

interface Hashable {
    Hash(): number;
}

export { Hashable, stringHash };
