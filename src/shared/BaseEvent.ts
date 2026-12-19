class BaseEvent {
    protected cancellable: boolean = true;
    protected iscancelled: boolean = false;

    Cancel(): void {
        if (this.cancellable) {
            this.iscancelled = true;
        }
    }

    IsCancelled(): boolean {
        return this.iscancelled;
    }
}

export { BaseEvent };
