/**
 * Relay WebSocket client for wisps.
 *
 * Handles connection, DID registration, envelope sending/receiving,
 * offline message fetching, and automatic reconnection.
 *
 * Copied from @umbra/test-bot/relay.ts to avoid cross-package
 * TypeScript compilation issues (test-bot has no build step).
 */
import WebSocket from 'ws';
export class RelayClient {
    ws = null;
    did;
    url;
    handlers = [];
    _registered = false;
    pingInterval = null;
    _reconnectEnabled = false;
    _reconnectAttempts = 0;
    _maxReconnectAttempts = 5;
    _reconnectBaseDelay = 1000;
    _reconnectTimer = null;
    _intentionalDisconnect = false;
    constructor(url, did) {
        this.url = url;
        this.did = did;
    }
    get registered() { return this._registered; }
    get connected() { return this.ws?.readyState === WebSocket.OPEN; }
    enableReconnect(maxAttempts = 5, baseDelayMs = 1000) {
        this._reconnectEnabled = true;
        this._maxReconnectAttempts = maxAttempts;
        this._reconnectBaseDelay = baseDelayMs;
    }
    connect() {
        return new Promise((resolve, reject) => {
            this._intentionalDisconnect = false;
            this.ws = new WebSocket(this.url);
            const timeout = setTimeout(() => {
                this.ws?.close();
                reject(new Error('Connection timeout'));
            }, 10000);
            this.ws.on('open', () => {
                clearTimeout(timeout);
                this.send({ type: 'register', did: this.did });
            });
            this.ws.on('message', (raw) => {
                try {
                    const str = typeof raw === 'string' ? raw : raw.toString('utf-8');
                    const msg = JSON.parse(str);
                    if (msg.type === 'registered') {
                        this._registered = true;
                        this._reconnectAttempts = 0;
                        if (this.pingInterval)
                            clearInterval(this.pingInterval);
                        this.pingInterval = setInterval(() => {
                            if (this.connected)
                                this.send({ type: 'ping' });
                        }, 30000);
                        resolve();
                    }
                    for (const h of this.handlers) {
                        try {
                            h(msg);
                        }
                        catch { /* ignore */ }
                    }
                }
                catch { /* ignore parse errors */ }
            });
            this.ws.on('error', (err) => {
                clearTimeout(timeout);
                if (!this._registered)
                    reject(err);
            });
            this.ws.on('close', () => {
                const wasRegistered = this._registered;
                this._registered = false;
                if (this.pingInterval) {
                    clearInterval(this.pingInterval);
                    this.pingInterval = null;
                }
                if (wasRegistered && !this._intentionalDisconnect && this._reconnectEnabled) {
                    this.attemptReconnect();
                }
            });
        });
    }
    onMessage(handler) {
        this.handlers.push(handler);
        return () => { this.handlers = this.handlers.filter((h) => h !== handler); };
    }
    sendEnvelope(toDid, envelope) {
        this.send({
            type: 'send',
            to_did: toDid,
            payload: JSON.stringify(envelope),
        });
    }
    fetchOffline() {
        this.send({ type: 'fetch_offline' });
    }
    send(msg) {
        if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(msg));
        }
    }
    disconnect() {
        this._intentionalDisconnect = true;
        if (this._reconnectTimer) {
            clearTimeout(this._reconnectTimer);
            this._reconnectTimer = null;
        }
        if (this.pingInterval)
            clearInterval(this.pingInterval);
        this.ws?.close();
        this.ws = null;
        this._registered = false;
    }
    attemptReconnect() {
        if (this._reconnectAttempts >= this._maxReconnectAttempts)
            return;
        const delay = Math.min(this._reconnectBaseDelay * Math.pow(2, this._reconnectAttempts), 30000);
        this._reconnectAttempts++;
        this._reconnectTimer = setTimeout(async () => {
            this._reconnectTimer = null;
            try {
                await this.connect();
                this.fetchOffline();
            }
            catch { /* retry via close handler */ }
        }, delay);
    }
}
//# sourceMappingURL=relay-client.js.map