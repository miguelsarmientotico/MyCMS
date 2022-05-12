export const textTruncate = (text: string, maxLetter = 30, add = "...") => {
    if (text == null) return text;
    return text.length > maxLetter ? (text.substring(0, maxLetter) + add) : text;
};
