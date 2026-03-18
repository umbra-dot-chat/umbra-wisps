/**
 * Scenario framework for orchestrating wisp behavior sequences.
 *
 * Scenarios are named sequences of steps that exercise different
 * wisp capabilities (DMs, groups, calls, friend requests).
 */
export async function runScenario(scenario, orchestrator) {
    const ctx = {
        orchestrator,
        wisps: orchestrator.getWisps(),
        state: new Map(),
    };
    console.log(`[Scenario] Running: ${scenario.name}`);
    for (const step of scenario.steps) {
        console.log(`[Scenario]   Step: ${step.name}`);
        try {
            await step.action(ctx);
        }
        catch (err) {
            console.error(`[Scenario]   FAILED: ${step.name}`, err);
            return { success: false, error: String(err) };
        }
    }
    console.log(`[Scenario] Completed: ${scenario.name}`);
    return { success: true };
}
// -- Scenario Registry --
const scenarios = new Map();
export function registerScenario(s) {
    scenarios.set(s.name, s);
}
export function getScenario(name) {
    return scenarios.get(name);
}
export function listScenarios() {
    return Array.from(scenarios.keys());
}
//# sourceMappingURL=index.js.map