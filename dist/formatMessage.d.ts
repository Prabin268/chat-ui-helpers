type MessagePart = {
    type: "text" | "link" | "mention" | "hashtag" | "emoji";
    value: string;
};
export declare function formatMessage(text: string): MessagePart[];
export {};
