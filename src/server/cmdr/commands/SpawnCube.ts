import { CmdrCommandDefinition } from "shared/cmdr/Cmdr";

const SpawnCube: CmdrCommandDefinition = {
    Name: "spawncube",
    Group: "Sandbox",
    Description: "Spawn a cube at your position",
    Aliases: ["cube", "c"],
    Args: [
        {
            Name: "tospawn",
            Description: "Cube to spawn",
            Type: "cube",
            Optional: false
        }
    ]
};

export = SpawnCube;
