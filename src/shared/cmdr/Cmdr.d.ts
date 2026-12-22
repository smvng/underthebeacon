export type CmdrGroup = "Developer" | "Sandbox" | "DefaultUtil" | "DefaultAdmin" | "Help" | "UserAlias";
export type CmdrType = "player" | "players" | "string" | "boolean" | "number" | "cube";

export type CmdrTypeDefintion = (registry: CmdrRegistry) => void;

export interface CmdrArgumentContext {
    Command: CmdrCommandContext;
    Type: CmdrType;
    Name: string;
    Object: CmdrArgumentDefinition;
    Required: boolean;
    Executor: Player;
    RawValue: string;
    RawSegments: string[];
}

export interface CmdrCommandContext {
    RawText: string;
    Object: CmdrCommandDefinition;
    Group: CmdrGroup;
    Executor: Player;
    ArgumentDefinitions: CmdrArgumentDefinition[];
    RawArguments: string[];
    Arguments: CmdrArgumentContext[];
}

export interface CmdrArgumentDefinition {
    Type: CmdrType;
    Name: string;
    Description: string;
    Optional: boolean;
}

export type CmdrArgumentLike = CmdrArgumentDefinition | ((ctx: CmdrCommandContext) => CmdrArgumentDefinition);

export interface CmdrCommandDefinition {
    Name: string;
    Aliases: string[];
    Description: string;
    Group: CmdrGroup;
    Args: CmdrArgumentLike[];
}

export type CmdrCommand = (ctx: CmdrCommandContext, ...args: unknown[]) => string;

export interface CmdrHookContext {
    Executor: Player;
    Group: CmdrGroup;
}

export interface CmdrRegistry {
    Cmdr: CmdrServer;
    RegisterDefaultCommands(this: CmdrRegistry, groups?: string[] | Callback): void;
    RegisterCommandsIn(this: CmdrRegistry, container: Instance): void;
    RegisterTypesIn(this: CmdrRegistry, container: Instance): void;
    RegisterHooksIn(this: CmdrRegistry, container: Instance): void;
    RegisterType(name: string, newtype: unknown): void;
    RegisterHook(
        this: CmdrRegistry,
        hookName: "BeforeRun" | "AfterRun",
        callback: (context: CmdrHookContext) => string | undefined,
        priority?: number
    ): void;
}

export interface CmdrUtil {
    MakeEnumType: (name: string, values: unknown[]) => unknown;
}

export interface CmdrServer {
    Registry: CmdrRegistry;
    Util: CmdrUtil;
}

export interface CmdrClient {
    Registry: CmdrRegistry;
    SetActivationKeys(this: CmdrClient, keys: Enum.KeyCode[]): void;
    SetPlaceName(this: CmdrClient, name: string): void;
}
