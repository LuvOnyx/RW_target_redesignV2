export const lightenColor = (color: string, amount: number): string => {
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

    const lr = Math.min(255, Math.floor(r + (255 - r) * amount));
    const lg = Math.min(255, Math.floor(g + (255 - g) * amount));
    const lb = Math.min(255, Math.floor(b + (255 - b) * amount));

    return `#${lr.toString(16).padStart(2, "0")}${lg.toString(16).padStart(2, "0")}${lb.toString(16).padStart(2, "0")}`;
};
