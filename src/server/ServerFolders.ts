import { ServerStorage } from "@rbxts/services";

const FOLDER_MODELS = ServerStorage.FindFirstChild("models") as Folder;
const FOLDER_CUBE_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;
const FOLDER_BUILDING_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;
const FOLDER_NPC_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;
const FOLDER_STRUCTURE_MODELS = FOLDER_MODELS.FindFirstChild("cube") as Folder;

export { FOLDER_MODELS, FOLDER_CUBE_MODELS, FOLDER_BUILDING_MODELS, FOLDER_NPC_MODELS, FOLDER_STRUCTURE_MODELS };
