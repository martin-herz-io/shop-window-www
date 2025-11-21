// lib/changeVersion.ts
let version = Date.now(); // initialer Wert

export function bumpVersion() {
    version = Date.now(); // einfach neuer Timestamp
}

export function getVersion() {
    return version;
}
