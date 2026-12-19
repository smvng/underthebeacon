import { ServerStorage } from "@rbxts/services";

const FolderModels = ServerStorage.FindFirstChild("models") as Folder;
const FolderCubeModels = FolderModels.FindFirstChild("cube") as Folder;
const FolderBuildingModels = FolderModels.FindFirstChild("cube") as Folder;
const FolderNpcModels = FolderModels.FindFirstChild("cube") as Folder;
const FolderStructureModels = FolderModels.FindFirstChild("cube") as Folder;

export { FolderModels, FolderCubeModels, FolderBuildingModels, FolderNpcModels, FolderStructureModels };
