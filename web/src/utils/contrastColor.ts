function parseColorToRGB(hexOrFunc: string) {
    if (!hexOrFunc) return null;
    const s = hexOrFunc.trim().toLowerCase();

    const rgbMatch = s.match(/^rgba?\(\s*([^\)]+)\s*\)$/i);
    if (rgbMatch) {
        const parts = rgbMatch[1].split(',').map(p => p.trim());
        let r = parseFloat(parts[0]) || 0;
        let g = parseFloat(parts[1]) || 0;
        let b = parseFloat(parts[2]) || 0;
        let a = parts.length >= 4 ? parseFloat(parts[3]) : 1;
        if (String(parts[0]).includes('%')) r = Math.round(r * 2.55);
        if (String(parts[1]).includes('%')) g = Math.round(g * 2.55);
        if (String(parts[2]).includes('%')) b = Math.round(b * 2.55);
        return { r, g, b, a };
    }

    if (s[0] === '#') {
        let hex = s.slice(1);
        if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
        if (hex.length === 4) hex = hex.split('').map(c => c + c).join('');
        if (hex.length === 6) hex += "ff";
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        const a = parseInt(hex.slice(6, 8), 16) / 255;
        return { r, g, b, a };
    }

    return null;
}

function relativeLuminance(r: number, g: number, b: number) {
    const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function contrastRatio(rgb1: any, rgb2: any) {
    const L1 = relativeLuminance(rgb1.r, rgb1.g, rgb1.b);
    const L2 = relativeLuminance(rgb2.r, rgb2.g, rgb2.b);
    const brightest = Math.max(L1, L2);
    const darkest = Math.min(L1, L2);
    return (brightest + 0.05) / (darkest + 0.05);
}

function compositeOverWhite(r: number, g: number, b: number, a: number) {
    if (a >= 1) return { r, g, b };
    return {
        r: Math.round(r * a + 255 * (1 - a)),
        g: Math.round(g * a + 255 * (1 - a)),
        b: Math.round(b * a + 255 * (1 - a))
    };
}

export function contrastColor(bgColor: string) {
    const parsed = parseColorToRGB(bgColor);
    if (!parsed) return "#fff";

    const { r, g, b, a } = parsed;
    const { r: er, g: eg, b: eb } = compositeOverWhite(r, g, b, a);

    const black = { r: 0, g: 0, b: 0 };
    const white = { r: 255, g: 255, b: 255 };

    const contrastWithBlack = contrastRatio({ r: er, g: eg, b: eb }, black);
    const contrastWithWhite = contrastRatio({ r: er, g: eg, b: eb }, white);

    return contrastWithWhite >= contrastWithBlack ? "#fff" : "#000";
}