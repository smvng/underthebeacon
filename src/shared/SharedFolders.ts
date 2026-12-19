import { Workspace } from "@rbxts/services";

const FOLDER_CUBES = Workspace.FindFirstChild("Cubes") as Folder;
const FOLDER_BUILDINGS = Workspace.FindFirstChild("Buildings") as Folder;
const FOLDER_NPCS = Workspace.FindFirstChild("Npcs") as Folder;
const FOLDER_STRUCTURES = Workspace.FindFirstChild("Structures") as Folder;

export { FOLDER_CUBES, FOLDER_BUILDINGS, FOLDER_NPCS, FOLDER_STRUCTURES };
