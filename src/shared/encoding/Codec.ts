export abstract class Codec<T> {
    protected item: T;

    constructor(item: T) {
        this.item = item;
    }

    abstract EncodeFromSelf(): string;
    abstract DecodeToSelf(data: string): void;
}
