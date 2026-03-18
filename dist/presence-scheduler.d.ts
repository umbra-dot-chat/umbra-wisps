/**
 * PresenceScheduler -- manages wisp online/offline shifts.
 *
 * Each wisp gets a "shift" window of hours when it is online.
 * Shifts overlap so there are always 4-8 wisps online at any time.
 * Off-shift wisps disconnect from the relay and stop presence broadcasts.
 * On-shift wisps reconnect and resume normal operation.
 */
import { EventEmitter } from 'events';
import type { Wisp } from './wisp.js';
export interface WispShift {
    wispName: string;
    /** Hour (0-23) when the wisp comes online */
    startHour: number;
    /** Duration in hours (8-16) */
    durationHours: number;
    /** Random offset in minutes (-30 to +30) to prevent synchronized starts */
    jitterMinutes: number;
}
/**
 * Default shift distribution ensures 4-8 wisps are always online:
 * - Group A (indices 0,3,6,9):  6am-10pm  (16h)
 * - Group B (indices 1,4,7,10): 2pm-6am   (16h)
 * - Group C (indices 2,5,8,11): 10pm-2pm  (16h)
 *
 * Each shift has generous overlap so transitions feel natural.
 * Wisps that go offline broadcast a presence_offline event.
 * Wisps that come online reconnect and broadcast presence_online.
 */
export declare class PresenceScheduler extends EventEmitter {
    private getWisp;
    private getAllWispNames;
    private shifts;
    private checkInterval;
    private onlineWisps;
    private running;
    constructor(getWisp: (name: string) => Wisp | undefined, getAllWispNames: () => string[]);
    /** Generate default shifts for all wisps. */
    generateShifts(): void;
    /** Check if a wisp should be online right now. */
    isOnShift(wispName: string): boolean;
    /** Start the scheduler -- checks every 5 minutes. */
    start(): void;
    stop(): void;
    /** Check all wisps and bring online / take offline as needed. */
    private check;
    private bringOnline;
    private takeOffline;
    /** Get current status. */
    getStatus(): {
        online: string[];
        offline: string[];
        shifts: WispShift[];
    };
}
//# sourceMappingURL=presence-scheduler.d.ts.map