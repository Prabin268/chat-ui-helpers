// src/formatMessage.ts
function formatMessage(text) {
  if (typeof text !== "string") {
    throw new Error("Input must be a string");
  }
  const regex = /(https?:\/\/[^\s)"']+)|(@\w+)|(#\w+)|([\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FEFF}\u{1F000}-\u{1F02F}])/gu;
  const parts = [];
  let lastIndex = 0;
  const matches = text.matchAll(regex);
  for (const match of matches) {
    const [fullMatch, link, mention, hashtag, emoji] = match;
    const offset = match.index ?? 0;
    if (offset > lastIndex) {
      parts.push({
        type: "text",
        value: text.slice(lastIndex, offset)
      });
    }
    if (link) {
      parts.push({ type: "link", value: link });
    } else if (mention) {
      parts.push({ type: "mention", value: mention });
    } else if (hashtag) {
      parts.push({ type: "hashtag", value: hashtag });
    } else if (emoji) {
      parts.push({ type: "emoji", value: emoji });
    }
    lastIndex = offset + fullMatch.length;
  }
  if (lastIndex < text.length) {
    parts.push({
      type: "text",
      value: text.slice(lastIndex)
    });
  }
  return parts;
}

// src/renderMessage.ts
function renderMessage(text) {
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
          children: part.value
        };
      case "hashtag":
        return {
          type: "span",
          props: { key: i, style: { color: "#9333ea" } },
          children: part.value
        };
      case "link":
        return {
          type: "a",
          props: { key: i, href: part.value },
          children: part.value
        };
      case "emoji":
        return {
          type: "span",
          props: {
            key: i,
            style: { fontStyle: "normal" },
            role: "img",
            "aria-label": `emoji ${part.value}`
          },
          children: part.value
        };
      default:
        return {
          type: "span",
          props: { key: i },
          children: part.value
        };
    }
  });
}
export {
  formatMessage,
  renderMessage
};
