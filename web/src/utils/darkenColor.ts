export const darkenColor = (color: string, amount: number): string => {
    let r: number, g: number, b: number;

    if (color.startsWith("#")) {
        const hex = color.replace("#", "");
        r = parseInt(hex.substring(0, 2), 16);
        g = parseInt(hex.substring(2, 4), 16);
        b = parseInt(hex.substring(4, 6), 16);
    } else if (color.startsWith("rgb")) {
        const match = color.match(/\d+/g);
        if (!match) throw new Error("Invalid RGB color");
        [r, g, b] = match.map(Number);
    } else {
        throw new Error("Unsupported color format. Use hex (#RRGGBB) or rgb(r,g,b).");
    }

    const dr = Math.max(0, Math.floor(r * (1 - amount)));
    const dg = Math.max(0, Math.floor(g * (1 - amount)));
    const db = Math.max(0, Math.floor(b * (1 - amount)));

    return `#${dr.toString(16).padStart(2, "0")}${dg.toString(16).padStart(2, "0")}${db.toString(16).padStart(2, "0")}`;
};
