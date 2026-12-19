class BaseEvent {
    protected cancellable: boolean = true;
    protected iscancelled: boolean = false;

    cancel(): void {
        if (this.cancellable) {
            this.iscancelled = true;
        }
    }

    isCancelled(): boolean {
        return this.iscancelled;
    }
}

export { BaseEvent };
