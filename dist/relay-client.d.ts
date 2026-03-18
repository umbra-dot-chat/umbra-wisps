/**
 * Relay WebSocket client for wisps.
 *
 * Handles connection, DID registration, envelope sending/receiving,
 * offline message fetching, and automatic reconnection.
 *
 * Copied from @umbra/test-bot/relay.ts to avoid cross-package
 * TypeScript compilation issues (test-bot has no build step).
 */
export type ServerMessage = {
    type: 'registered';
    did: string;
} | {
    type: 'message';
    from_did: string;
    payload: string;
    timestamp: number;
} | {
    type: 'ack';
    id: string;
} | {
    type: 'pong';
} | {
    type: 'offline_messages';
    messages: {
        from_did: string;
        payload: string;
        timestamp: number;
    }[];
} | {
    type: 'error';
    message: string;
} | {
    type: 'call_room_created';
    room_id: string;
    group_id: string;
} | {
    type: 'call_participant_joined';
    room_id: string;
    did: string;
} | {
    type: 'call_participant_left';
    room_id: string;
    did: string;
} | {
    type: 'call_signal_forward';
    room_id: string;
    from_did: string;
    payload: string;
};
export type MessageHandler = (msg: ServerMessage) => void;
export declare class RelayClient {
    private ws;
    private did;
    private url;
    private handlers;
    private _registered;
    private pingInterval;
    private _reconnectEnabled;
    private _reconnectAttempts;
    private _maxReconnectAttempts;
    private _reconnectBaseDelay;
    private _reconnectTimer;
    private _intentionalDisconnect;
    constructor(url: string, did: string);
    get registered(): boolean;
    get connected(): boolean;
    enableReconnect(maxAttempts?: number, baseDelayMs?: number): void;
    connect(): Promise<void>;
    onMessage(handler: MessageHandler): () => void;
    sendEnvelope(toDid: string, envelope: object): void;
    fetchOffline(): void;
    send(msg: object): void;
    disconnect(): void;
    private attemptReconnect;
}
//# sourceMappingURL=relay-client.d.ts.map