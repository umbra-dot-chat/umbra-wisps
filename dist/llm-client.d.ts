/**
 * Minimal Ollama LLM client for wisp chat responses.
 *
 * Follows the pattern from umbra-ghost-ai/src/llm/ollama.ts
 * but simplified — wisps only need basic chat completion.
 * Falls back to persona-aware canned responses when Ollama is unavailable.
 */
export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}
export declare class WispLLMClient {
    private readonly baseUrl;
    private readonly model;
    private ollamaAvailable;
    constructor(baseUrl?: string, model?: string);
    /** Send a chat completion request. Falls back to canned responses. */
    chat(messages: ChatMessage[]): Promise<string>;
    /** Extract persona name from system prompt and pick a canned response. */
    private fallbackResponse;
    /** Check if Ollama is reachable and list available models. */
    healthCheck(): Promise<boolean>;
}
//# sourceMappingURL=llm-client.d.ts.map