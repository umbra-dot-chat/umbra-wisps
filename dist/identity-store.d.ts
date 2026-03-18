/**
 * Persistent identity store for wisps.
 *
 * Generates Ed25519 + X25519 keypairs and DID identifiers,
 * following the same pattern as umbra-test-bot/crypto.ts.
 * Identities are saved per-wisp in the data directory.
 */
export interface WispIdentity {
    did: string;
    displayName: string;
    signingPrivateKey: string;
    signingPublicKey: string;
    encryptionPrivateKey: string;
    encryptionPublicKey: string;
}
/**
 * Load an existing wisp identity from disk, or create a new one.
 * Each wisp gets its own subdirectory under dataDir.
 */
export declare function loadOrCreateWispIdentity(dataDir: string, name: string): WispIdentity;
//# sourceMappingURL=identity-store.d.ts.map