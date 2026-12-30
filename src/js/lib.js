// Decode valid percent-encoded sequences, leave anything malformed as-is
export function decode(value) {
    return value.replace(/(%[0-9a-f]{2})+/gi, (encoded) => {
        try {
            return decodeURIComponent(encoded);
        } catch {
            return encoded;
        }
    });
}

// Also works for objects without a prototype, e.g. named capture groups
export function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
}
