import { runCO2 } from './co2.js';
import { runCO3 } from './co3.js';
import { runCO4 } from './co4.js';
import { runCO5 } from './co5.js';
import { runCO6 } from './co6.js';

export const MAX_SUPPORTED_SESSION = 36;
export function runAdvancedSession(sessionId, products, events) {
  const session = Number(sessionId);
  if (!Number.isInteger(session) || session < 7 || session > MAX_SUPPORTED_SESSION) {
    throw Object.assign(new Error(`This release supports Sessions 1-${MAX_SUPPORTED_SESSION} only.`), { status: 404 });
  }
  if (session >= 7 && session <= 12) return runCO2(session, products, events);
  if (session >= 13 && session <= 18) return runCO3(session, products, events);
  if (session >= 19 && session <= 24) return runCO4(session, products, events);
  if (session >= 25 && session <= 30) return runCO5(session, products, events);
  if (session >= 31 && session <= 36) return runCO6(session, products, events);
  throw Object.assign(new Error('Session module is not included in this release.'), { status: 404 });
}
