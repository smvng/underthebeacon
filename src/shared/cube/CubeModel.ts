function checkCubeModels(container: Folder): void {
    for (const cubeModel of container.GetChildren()) {
        if (cubeModel.IsA("Model")) {
            if (!cubeModel.HasTag("CubeModel")) {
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

export { checkCubeModels };
