/**
 * BabbleLibrary -- Manages pre-generated babble audio clips for
 * wisp voice channel playback.
 *
 * Scans the babble directory, indexes clips by wisp name, categorizes
 * by duration (using file size as proxy), and provides random unplayed
 * clip selection with history tracking.
 */
export type BabbleDuration = 'short' | 'medium' | 'long';
export interface BabbleClip {
    path: string;
    duration: BabbleDuration;
    index: number;
}
export declare class BabbleLibrary {
    private babbleDir;
    private clips;
    private playedHistory;
    constructor(babbleDir: string);
    /** Scan babble directory and index all clips. */
    load(): Promise<void>;
    /**
     * Get a random unplayed clip for a wisp.
     *
     * If preferDuration is specified, tries to find a clip of that duration
     * first, then falls back to any unplayed clip. Automatically resets
     * history when all clips have been played.
     */
    getClip(wispName: string, preferDuration?: BabbleDuration): BabbleClip | null;
    /** Mark a clip as played. */
    markPlayed(wispName: string, clipIndex: number): void;
    /** Reset play history for a wisp (called when all clips exhausted). */
    resetHistory(wispName: string): void;
    /** Check if a wisp has any clips available. */
    hasClips(wispName: string): boolean;
    /** Get clip count per wisp. */
    getStats(): Record<string, number>;
}
//# sourceMappingURL=babble-library.d.ts.map