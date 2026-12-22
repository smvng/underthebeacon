import { ServerScriptService, ServerStorage } from "@rbxts/services";

export const FOLDER_SERVER_EXTRA_PACKAGES = ServerScriptService.FindFirstChild("server_extra_packages") as Folder;
export const FOLDER_SERVER_PACKAGES = ServerScriptService.FindFirstChild("server_packages") as Folder;
export const FOLDER_SERVER_GENERATED = ServerScriptService.FindFirstChild("server_generated") as Folder;

export const FOLDER_MODELS = ServerStorage.FindFirstChild("models") as Folder;
export const FOLDER_CUBE_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;
export const FOLDER_BUILDING_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;
export const FOLDER_NPC_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;
export const FOLDER_STRUCTURE_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;
