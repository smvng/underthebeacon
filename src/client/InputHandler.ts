import { UserInputService } from "@rbxts/services";

function handleClick(input: InputObject) {
    const mouseLocation = UserInputService.GetMouseLocation();
    print(`clicked at ${mouseLocation.X}, ${mouseLocation.Y}`);
}

export function initInputHandler(): void {
    UserInputService.InputBegan.Connect((input, isProcessed) => {
        if (!isProcessed) {
            if (
                input.UserInputType === Enum.UserInputType.MouseButton1 ||
                input.UserInputType === Enum.UserInputType.Touch
            ) {
                handleClick(input);
            }
        }
    });
}
