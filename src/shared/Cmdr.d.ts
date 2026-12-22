type CmdrGroup = "Developer" | "Sandbox" | "DefaultUtil" | "DefaultAdmin" | "Help" | "UserAlias";
type CmdrType = "player" | "players" | "string" | "boolean" | "number" | "cube";

type CmdrTypeDefintion = (registry: CmdrRegistry) => void;

interface CmdrArgumentContext {
    Command: CmdrCommandContext;
    Type: CmdrType;
    Name: string;
    Object: CmdrArgumentDefinition;
    Required: boolean;
    Executor: Player;
    RawValue: string;
    RawSegments: string[];
}

interface CmdrCommandContext {
    RawText: string;
    Object: CmdrCommandDefinition;
    Group: CmdrGroup;
    Executor: Player;
    ArgumentDefinitions: CmdrArgumentDefinition[];
    RawArguments: string[];
    Arguments: CmdrArgumentContext[];
}

interface CmdrArgumentDefinition {
    Type: CmdrType;
    Name: string;
    Description: string;
    Optional: boolean;
}

type CmdrArgumentLike = CmdrArgumentDefinition | ((ctx: CmdrCommandContext) => CmdrArgumentDefinition);

interface CmdrCommandDefinition {
    Name: string;
    Aliases: string[];
    Description: string;
    Group: CmdrGroup;
    Args: CmdrArgumentLike[];
}

type CmdrCommand = (ctx: CmdrCommandContext, ...args: unknown[]) => string;

interface CmdrHookContext {
    Executor: Player;
    Group: CmdrGroup;
}

interface CmdrRegistry {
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

interface CmdrUtil {
    MakeEnumType: (name: string, values: unknown[]) => unknown;
}

interface CmdrServer {
    Registry: CmdrRegistry;
    Util: CmdrUtil;
}

interface CmdrClient {
    Registry: CmdrRegistry;
    SetActivationKeys(this: CmdrClient, keys: Enum.KeyCode[]): void;
    SetPlaceName(this: CmdrClient, name: string): void;
}

export { CmdrRegistry, CmdrServer, CmdrClient, CmdrHookContext, CmdrCommandDefinition, CmdrCommand, CmdrTypeDefintion };
