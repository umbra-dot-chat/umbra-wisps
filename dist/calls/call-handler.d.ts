/**
 * WispCallHandler -- answers incoming WebRTC calls with babble audio.
 *
 * Uses @roamhq/wrtc for server-side WebRTC. Streams babble audio clips
 * (decoded from MP3 via FFmpeg) with natural pauses between clips.
 * Falls back to test signals if no babble library is configured.
 */
import type { WispIdentity } from '../identity-store.js';
import type { RelayClient } from '../relay-client.js';
import type { BabbleLibrary } from './babble-library.js';
export interface ActiveWispCall {
    callId: string;
    peerDid: string;
    callType: 'voice' | 'video';
    peer: RTCPeerConnection;
    audioFeedTimeout: ReturnType<typeof setTimeout> | null;
    babbleTimeout: ReturnType<typeof setTimeout> | null;
    videoInterval: ReturnType<typeof setInterval> | null;
}
declare function loadWrtc(): any;
export declare class WispCallHandler {
    readonly identity: WispIdentity;
    readonly relay: RelayClient;
    readonly wispName: string;
    activeCall: ActiveWispCall | null;
    private babbleLibrary;
    private ffmpegPath;
    private audioSource;
    private currentClipSamples;
    private sampleOffset;
    private silenceFrame;
    private feedStartTime;
    private feedTickCount;
    constructor(identity: WispIdentity, relay: RelayClient, wispName: string, babbleLibrary?: BabbleLibrary);
    /** Set the babble library (can be set after construction). */
    setBabbleLibrary(lib: BabbleLibrary): void;
    get enabled(): boolean;
    get busy(): boolean;
    static loadWrtc: typeof loadWrtc;
    handleOffer(payload: {
        callId: string;
        sdp: string;
        callType: string;
        senderDid: string;
        conversationId: string;
    }): Promise<void>;
    /**
     * Start drift-compensating audio feed. Uses babble clips when available,
     * falls back to sine wave test signal.
     */
    private startBabbleAudioFeed;
    /** Feed one 10ms audio frame: silence when idle, PCM when playing a clip. */
    private feedBabbleFrame;
    /** Schedule the next babble clip after a natural pause (3-15s). */
    private scheduleNextBabbleClip;
    /** Load and decode the next babble clip, then begin playing it. */
    private playNextBabbleClip;
    /** Decode an audio file to raw PCM samples via FFmpeg. */
    private decodeToPCM;
    handleIceCandidate(payload: {
        callId: string;
        candidate: string;
        sdpMid: string | null;
        sdpMLineIndex: number | null;
    }): void;
    handleEnd(payload: {
        callId: string;
    }): void;
    cleanup(): void;
}
export {};
//# sourceMappingURL=call-handler.d.ts.map