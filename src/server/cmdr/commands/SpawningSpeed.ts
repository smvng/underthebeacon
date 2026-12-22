import { ICmdrCommandDefinition } from "shared/cmdr/Cmdr";

const SpawningSpeed: ICmdrCommandDefinition = {
    Name: "spawningspeed",
    Description: "Set spawning speed multiplier",
    Group: "Sandbox",
    Aliases: ["ss"],
    Args: [
        {
            Name: "speedmult",
            Description: "The speed multiplier",
            Type: "number",
            Optional: false
        }
    ]
};

export = SpawningSpeed;
