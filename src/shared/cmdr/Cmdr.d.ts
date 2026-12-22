export type CmdrGroup = "Developer" | "Sandbox" | "DefaultUtil" | "DefaultAdmin" | "Help" | "UserAlias";
export type CmdrType = "player" | "players" | "string" | "boolean" | "number" | "cube";

export type CmdrTypeDefintion = (registry: ICmdrRegistry) => void;

export interface ICmdrArgumentContext {
    Command: ICmdrCommandContext;
    Type: CmdrType;
    Name: string;
    Object: ICmdrArgumentDefinition;
    Required: boolean;
    Executor: Player;
    RawValue: string;
    RawSegments: string[];
}

export interface ICmdrCommandContext {
    RawText: string;
    Object: ICmdrCommandDefinition;
    Group: CmdrGroup;
    Executor: Player;
    ArgumentDefinitions: ICmdrArgumentDefinition[];
    RawArguments: string[];
    Arguments: ICmdrArgumentContext[];
}

export interface ICmdrArgumentDefinition {
    Type: CmdrType;
    Name: string;
    Description: string;
    Optional: boolean;
}

export type CmdrArgumentLike = ICmdrArgumentDefinition | ((ctx: ICmdrCommandContext) => ICmdrArgumentDefinition);

export interface ICmdrCommandDefinition {
    Name: string;
    Aliases: string[];
    Description: string;
    Group: CmdrGroup;
    Args: CmdrArgumentLike[];
}

export type CmdrCommand = (ctx: ICmdrCommandContext, ...args: unknown[]) => string;

export interface ICmdrHookContext {
    Executor: Player;
    Group: CmdrGroup;
}

export interface ICmdrRegistry {
    Cmdr: ICmdrServer;
    RegisterDefaultCommands(this: ICmdrRegistry, groups?: string[] | Callback): void;
    RegisterCommandsIn(this: ICmdrRegistry, container: Instance): void;
    RegisterTypesIn(this: ICmdrRegistry, container: Instance): void;
    RegisterHooksIn(this: ICmdrRegistry, container: Instance): void;
    RegisterType(name: string, newtype: unknown): void;
    RegisterHook(
        this: ICmdrRegistry,
        hookName: "BeforeRun" | "AfterRun",
        callback: (context: ICmdrHookContext) => string | undefined,
        priority?: number
    ): void;
}

export interface ICmdrUtil {
    MakeEnumType: (name: string, values: unknown[]) => unknown;
}

export interface ICmdrServer {
    Registry: ICmdrRegistry;
    Util: ICmdrUtil;
}

export interface ICmdrClient {
    Registry: ICmdrRegistry;
    SetActivationKeys(this: ICmdrClient, keys: Enum.KeyCode[]): void;
    SetPlaceName(this: ICmdrClient, name: string): void;
}
