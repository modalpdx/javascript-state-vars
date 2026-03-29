function createProxy(state, handlers) {
    return new Proxy(state, {
        get(target, prop) {
            const val = target[prop];
            return handlers[prop]?.get?.(val) ?? val;
        },
        set(target, prop, value) {
            const newVal = handlers[prop]?.set?.(value) ?? value;
            target[prop] = newVal;
            return true;
        }
    });
}
