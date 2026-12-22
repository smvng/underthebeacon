import { ICmdrCommandDefinition } from "shared/cmdr/Cmdr";

const ClearCubes: ICmdrCommandDefinition = {
    Name: "clearcubes",
    Group: "Sandbox",
    Description: "Destroy all ground cubes",
    Aliases: ["c"],
    Args: []
};

export = ClearCubes;
