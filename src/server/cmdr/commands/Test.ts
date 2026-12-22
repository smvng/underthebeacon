import { CmdrCommandDefinition } from "shared/cmdr/Cmdr";

const Test: CmdrCommandDefinition = {
    Name: "test",
    Aliases: [],
    Description: "test desc 123",
    Group: "Developer",
    Args: [
        {
            Name: "somearg",
            Description: "does something",
            Type: "string",
            Optional: true
        }
    ]
};

export = Test;
