export type MessageNode = {
    type: string;
    props?: Record<string, any>;
    children: string;
};
export declare function renderMessage(text: string): MessageNode[];
