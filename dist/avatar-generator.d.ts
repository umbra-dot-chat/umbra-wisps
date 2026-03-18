/**
 * Deterministic avatar generator for wisps.
 *
 * Produces a unique SVG avatar from a seed string by hashing
 * it with SHA-256 and using the resulting bytes to derive
 * colors, shape positions, and sizes. Every wisp gets a
 * visually distinct abstract geometric avatar.
 */
/** Generate a deterministic SVG avatar from a seed string. */
export declare function generateWispAvatar(seed: string): string;
/** Save an SVG avatar to the wisp's data directory. */
export declare function saveAvatar(dataDir: string, name: string, svgContent: string): void;
//# sourceMappingURL=avatar-generator.d.ts.map