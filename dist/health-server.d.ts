/**
 * HTTP health/control server for the wisp orchestrator.
 *
 * Provides REST endpoints for status, friend management,
 * group creation, and scenario execution.
 */
import { type Server } from 'node:http';
import type { WispOrchestrator } from './orchestrator.js';
export declare function startHealthServer(orchestrator: WispOrchestrator, port: number): Server;
//# sourceMappingURL=health-server.d.ts.map