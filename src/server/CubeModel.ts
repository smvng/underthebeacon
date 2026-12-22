import { CUBE_TYPES } from "shared/cube/CubeTypeRegistry";
import { FOLDER_CUBE_MODELS } from "./ServerFolders";

const CUBE_MODEL_TAG = "CubeModel";
const CUBE_GROUND_TICK_SPEED = "CubeGroundTickSpeed";
const CUBE_HOLD_TICK_SPEED = "CubeHoldTickSpeed";
const CUBE_STATE_ID_ATTR = "StateId";

function checkCubeModels(): void {
    for (const cubeKey of CUBE_TYPES.GetKeys()) {
        const cubeModel = FOLDER_CUBE_MODELS.FindFirstChild(cubeKey.Name());
        if (cubeModel === undefined) {
            warn(`Cube "${cubeKey.Name()}" has no model`);
            continue;
        }
        if (cubeModel.IsA("Model")) {
            if (!cubeModel.HasTag(CUBE_MODEL_TAG)) {
                warn(`Cube Model "${cubeModel.Name}" isn't tagged CubeModel`);
            }
            const core = cubeModel.PrimaryPart;
            if (core === undefined) {
                warn(`Cube Model "${cubeModel.Name}" has no PrimaryPart`);
            } else if (core.Name !== "Core") {
                warn(`Cube Model "${cubeModel.Name}"'s PrimaryPart isn't named "Core"`);
            }
        }
    }
}

export { checkCubeModels, CUBE_MODEL_TAG, CUBE_GROUND_TICK_SPEED, CUBE_HOLD_TICK_SPEED, CUBE_STATE_ID_ATTR };
