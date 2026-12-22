import { ICmdrCommandDefinition } from "shared/cmdr/Cmdr";

const SpawnCube: ICmdrCommandDefinition = {
    Name: "spawncube",
    Group: "Sandbox",
    Description: "Spawn a cube at your position",
    Aliases: ["sc"],
    Args: [
        {
            Name: "tospawn",
            Description: "Cube to spawn",
            Type: "cube",
            Optional: false
        },
        {
            Name: "count",
            Description: "How many cubes to spawn",
            Type: "number",
            Optional: true
        }
    ]
};

export = SpawnCube;
