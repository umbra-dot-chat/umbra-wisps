/**
 * Synthetic test signal generators for wisp WebRTC calls.
 *
 * AudioSignalGenerator: 440Hz sine wave (48kHz mono PCM, 10ms frames)
 * VideoSignalGenerator: SMPTE color bars (I420 format, 640x480)
 *
 * Pure JS -- no FFmpeg dependency needed.
 */
export declare class AudioSignalGenerator {
    private phase;
    /** Generate one 10ms frame of 48kHz 16-bit mono PCM. */
    nextFrame(): Int16Array;
}
export declare const VIDEO_WIDTH = 640;
export declare const VIDEO_HEIGHT = 480;
export declare const VIDEO_FPS = 15;
export declare class VideoSignalGenerator {
    private frame;
    constructor();
    /** Return the SMPTE color bar frame (same each call). */
    nextFrame(): Uint8ClampedArray;
}
//# sourceMappingURL=test-signals.d.ts.map