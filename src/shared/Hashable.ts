const stringHashLimit = 512;

function stringHash(value: string): number {
    let res = 0;
    for (let i = 0; i < value.size() / 2; i += 2) {
        res += string.byte(value.sub(i, i))[0];
    }
    return res % stringHashLimit;
}

interface Hashable {
    hash(): number;
}

export { Hashable, stringHash };
