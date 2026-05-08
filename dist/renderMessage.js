import { formatMessage } from "./formatMessage.js";
export function renderMessage(text) {
    if (typeof text !== "string") {
        throw new Error("Input must be a string");
    }
    const parts = formatMessage(text);
    return parts.map((part, i) => {
        switch (part.type) {
            case "mention":
                return {
                    type: "span",
                    props: { key: i, style: { color: "#2563eb" } },
                    children: part.value,
                };
            case "hashtag":
                return {
                    type: "span",
                    props: { key: i, style: { color: "#9333ea" } },
                    children: part.value,
                };
            case "link":
                return {
                    type: "a",
                    props: { key: i, href: part.value },
                    children: part.value,
                };
            case "emoji":
                return {
                    type: "span",
                    props: {
                        key: i,
                        style: { fontStyle: "normal" },
                        role: "img",
                        "aria-label": `emoji ${part.value}`,
                    },
                    children: part.value,
                };
            default:
                return {
                    type: "span",
                    props: { key: i },
                    children: part.value,
                };
        }
    });
}
