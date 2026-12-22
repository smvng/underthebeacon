export interface ProfileStore {
    New: <D>(name: string, defaultProfile: D) => Store<D>;
}

export type ProfileUserIdMap = Map<number, PlayerProfiles>;

export interface PlayerProfiles {
    PlayerData: Profile<PlayerData>;
    SaveData: Profile<SaveData>;
    SaveCubes: Profile<SaveCubes>;
    SaveBuildings: Profile<SaveBuildings>;
}

export interface Profile<D> {
    Data: D;
    AddUserId: (userId: number) => void;
    Reconcile: () => void;
    EndSession: () => void;
    OnSessionEnd: RBXScriptSignal;
}

export interface SessionHelper {
    Cancel: () => boolean;
}

export interface Store<D> {
    StartSessionAsync: (name: string, helper: SessionHelper) => Profile<D>;
}
export interface PlayerData {
    money: number;
}

export interface SaveData {
    saveName: string;
    seed: number;
}

export interface SaveCubes {
    codedcubes: string[];
}

export interface SaveBuildings {
    codedbuildings: string[];
}
