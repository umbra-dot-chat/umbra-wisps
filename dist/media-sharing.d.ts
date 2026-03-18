/**
 * Rich media content library for wisp community interactions.
 *
 * Provides curated content pools (images, links, fun facts) organized
 * by wisp interest areas so media sharing feels persona-consistent.
 */
export interface MediaContent {
    type: 'image' | 'link' | 'embed';
    url: string;
    title?: string;
    description?: string;
    /** Interest tags for persona matching */
    tags: string[];
}
/**
 * Get media content matching a wisp's interests.
 * Returns a random content item with affinity for the wisp's persona.
 */
export declare function getMediaForWisp(wispInterests: string[]): MediaContent | null;
/**
 * Get a fun fact matching a wisp's interests.
 */
export declare function getFunFactForWisp(wispInterests: string[]): string | null;
/**
 * Format a media share as a community message.
 * Returns the text content with embedded link/image markdown.
 */
export declare function formatMediaMessage(content: MediaContent): string;
/**
 * Format a fun fact share with persona flair.
 * Takes the wisp name for attribution.
 */
export declare function formatFunFact(fact: string, wispName: string): string;
/**
 * Decide what type of content to share (weighted random):
 * - 50% plain text (handled elsewhere)
 * - 25% link share
 * - 15% fun fact
 * - 10% image/embed
 */
export declare function pickContentType(): 'text' | 'link' | 'fun_fact' | 'image';
//# sourceMappingURL=media-sharing.d.ts.map