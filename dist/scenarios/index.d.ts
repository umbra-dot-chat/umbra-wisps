/**
 * Scenario framework for orchestrating wisp behavior sequences.
 *
 * Scenarios are named sequences of steps that exercise different
 * wisp capabilities (DMs, groups, calls, friend requests).
 */
import type { WispOrchestrator } from '../orchestrator.js';
import type { Wisp } from '../wisp.js';
export interface ScenarioStep {
    name: string;
    action: (ctx: ScenarioContext) => Promise<void>;
}
export interface WispScenario {
    name: string;
    description: string;
    steps: ScenarioStep[];
}
export interface ScenarioContext {
    orchestrator: WispOrchestrator;
    wisps: Wisp[];
    state: Map<string, unknown>;
}
export declare function runScenario(scenario: WispScenario, orchestrator: WispOrchestrator): Promise<{
    success: boolean;
    error?: string;
}>;
export declare function registerScenario(s: WispScenario): void;
export declare function getScenario(name: string): WispScenario | undefined;
export declare function listScenarios(): string[];
//# sourceMappingURL=index.d.ts.map