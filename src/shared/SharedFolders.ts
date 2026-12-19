import { Workspace } from "@rbxts/services";

const FolderCubes = Workspace.FindFirstChild("Cubes") as Folder;
const FolderBuildings = Workspace.FindFirstChild("Buildings") as Folder;
const FolderNpcs = Workspace.FindFirstChild("Npcs") as Folder;
const FolderStructures = Workspace.FindFirstChild("Structures") as Folder;

export { FolderCubes, FolderBuildings, FolderNpcs, FolderStructures };
