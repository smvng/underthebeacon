import "./ClientImporter";
import { initClientCmdr } from "./cmdr/CmdrClientHandler";
import { initInputHandler } from "./InputHandler";

print(`Initializing /src/client/main.client.ts`);

initClientCmdr();
initInputHandler();

print(`Initialized /src/client/main.client.ts`);
