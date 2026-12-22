import { CmdrCommand } from "shared/cmdr/Cmdr";

const TestServer: CmdrCommand = (ctx, somearg) => {
    if (typeIs(somearg, "string")) {
        print(`somearg: ${somearg}`);
    }
    print(`${ctx.Executor.Name} used the ${ctx.Object.Name} command`);
    return "Run successfully";
};

export = TestServer;
