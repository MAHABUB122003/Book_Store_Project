function getImgUrl(name) {
    if (!name) return '';
    if (/^(https?:\/\/|data:|blob:)/.test(name)) return name;
    try {
        return new URL(`../assets/books/${name}`, import.meta.url).href;
    } catch {
        return name;
    }
}

export { getImgUrl }
