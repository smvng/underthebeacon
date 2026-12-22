interface ICubeProperties {
    /** cannot be destroyed by the void if immortal, however still can be destroyed by durability */
    immortal: boolean;
    /** how many uses an item has before it breaks, undefined for unbreakable */
    maxDurability: number | undefined;
    /** how many seconds should wait between calling .GroundTick(), undefined means does not tick */
    groundTickSpeed: number | undefined;
    /** how many seconds should wait between calling .HoldTick(), undefined means does not tick */
    holdTickSpeed: number | undefined;
    /** how many seconds should the item be unusable for after being used, undefined means isnt usable */
    useCooldown: number | undefined;
    /** tooltip only */
    description: undefined | string;
    /** tooltip only */
    preferredClass: undefined | "melee" | "engineer" | "mage";
}

const DEFAULT_CUBE_PROPERTIES: ICubeProperties = {
    immortal: false,
    maxDurability: undefined,
    groundTickSpeed: undefined,
    holdTickSpeed: undefined,
    useCooldown: undefined,
    description: undefined,
    preferredClass: undefined
};

export { ICubeProperties, DEFAULT_CUBE_PROPERTIES };
