type MessagePart = {
    type: "text" | "link" | "mention" | "hashtag" | "emoji";
    value: string;
};
declare function formatMessage(text: string): MessagePart[];

type MessageNode = {
    type: string;
    props?: Record<string, any>;
    children: string;
};
declare function renderMessage(text: string): MessageNode[];

export { formatMessage, renderMessage };
