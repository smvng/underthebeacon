export interface IProfileStore {
    New: <D>(name: string, defaultProfile: D) => IStore<D>;
}

export interface ISaveDatas {
    SaveData: IProfile<ISaveData>;
    SaveCubes: IProfile<ISaveCubes>;
    SaveBuildings: IProfile<ISaveBuildings>;
}

export interface IProfile<D> {
    Data: D;
    AddUserId: (userId: number) => void;
    Reconcile: () => void;
    EndSession: () => void;
    OnSessionEnd: RBXScriptSignal;
}

export interface ISessionHelper {
    Cancel: () => boolean;
}

export interface IStore<D> {
    StartSessionAsync: (name: string, helper: ISessionHelper) => IProfile<D>;
}
export interface IPlayerData {
    money: number;
}

export interface ISaveData {
    saveName: string;
    seed: number;
}

export interface ISaveCubes {
    codedcubes: string[];
}

export interface ISaveBuildings {
    codedbuildings: string[];
}
