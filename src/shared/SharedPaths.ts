import { ReplicatedStorage, Workspace } from "@rbxts/services";

export const FOLDER_EXTRA_PACKAGES = ReplicatedStorage.FindFirstChild("extra_packages") as Folder; // /ExtraPackages/Shared
export const FOLDER_PACKAGES = ReplicatedStorage.FindFirstChild("packages") as Folder; // /Packages
export const FOLDER_SHARED_GENERATED = ReplicatedStorage.FindFirstChild("shared_generated") as Folder; // /src/shared

export const FOLDER_WORLD_CUBES = Workspace.FindFirstChild("Cubes") as Folder;
export const FOLDER_WORLD_BUILDINGS = Workspace.FindFirstChild("Buildings") as Folder;
export const FOLDER_WORLD_NPCS = Workspace.FindFirstChild("Npcs") as Folder;
export const FOLDER_WORLD_STRUCTURES = Workspace.FindFirstChild("Structures") as Folder;
