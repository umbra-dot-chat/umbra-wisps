/**
 * Crypto utilities for wisps messaging.
 *
 * Mirrors the Umbra protocol's encryption:
 *   - X25519 ECDH key agreement + AES-256-GCM
 *   - Deterministic conversation ID (SHA-256 of sorted DIDs)
 *   - UUID v4 generation
 *
 * Copied from @umbra/test-bot/crypto.ts to avoid cross-package
 * TypeScript compilation issues (test-bot has no build step).
 */
/**
 * Encrypt a message using X25519 ECDH + HKDF-SHA256 + AES-256-GCM.
 */
export declare function encryptMessage(plaintext: string, myEncryptionPrivateKey: string, friendEncryptionPublicKey: string, senderDid: string, recipientDid: string, timestamp: number, conversationId: string): {
    ciphertext: string;
    nonce: string;
};
/**
 * Decrypt a message using X25519 ECDH + HKDF-SHA256 + AES-256-GCM.
 */
export declare function decryptMessage(ciphertextBase64: string, nonceHex: string, myEncryptionPrivateKey: string, senderEncryptionPublicKey: string, senderDid: string, recipientDid: string, timestamp: number, conversationId: string): string;
/**
 * Encrypt a raw key using ECDH shared secret (for group key exchange).
 * Matches Rust umbra-core's decrypt_from_sender with group key parameters.
 */
export declare function encryptGroupKey(groupKeyHex: string, myEncryptionPrivateKey: string, recipientEncryptionPublicKey: string, groupId: string): {
    ciphertext: string;
    nonce: string;
};
/**
 * Decrypt a raw key using ECDH shared secret (for group key exchange).
 * Matches Rust umbra-core's encrypt_for_recipient with group key parameters.
 */
export declare function decryptGroupKey(ciphertextHex: string, nonceHex: string, myEncryptionPrivateKey: string, senderEncryptionPublicKey: string, groupId: string): string;
/**
 * Encrypt a message using a symmetric AES-256-GCM key (for group messages).
 * Matches Rust umbra-core's group message encryption format.
 */
export declare function encryptGroupMessage(plaintext: string, groupKeyHex: string, groupId: string, senderDid: string, timestamp: number): {
    ciphertext: string;
    nonce: string;
};
/**
 * Decrypt a message using a symmetric AES-256-GCM key (for group messages).
 * Matches Rust umbra-core's group message decryption format.
 */
export declare function decryptGroupMessage(ciphertextHex: string, nonceHex: string, groupKeyHex: string, groupId: string, senderDid: string, timestamp: number): string;
/**
 * Deterministic conversation ID: SHA-256(sorted_did_a | sorted_did_b).
 */
export declare function computeConversationId(didA: string, didB: string): string;
/**
 * Generate a UUID v4.
 */
export declare function uuid(): string;
//# sourceMappingURL=crypto.d.ts.map