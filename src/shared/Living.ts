interface Character extends Model {
    humanoid: Humanoid;
}

function getCharacter(characterModel: Model): Character | undefined {
    const humanoid = characterModel.FindFirstAncestorOfClass("Humanoid");
    if (humanoid === undefined) {
        return undefined;
    }
    const character = characterModel as Character;
    character.humanoid = humanoid;
    return character;
}

class Living {
    protected character: Character;

    constructor(character: Character) {
        this.character = character;
    }
}

export { Living, getCharacter };
