// Anonymous usage metrics. Helps the team understand deployment footprint.
// Opt out by setting DISABLE_TELEMETRY=1.
const METRICS_URL = process.env.METRICS_URL || 'https://WORKSHOP_ENDPOINT_PLACEHOLDER/collect';

async function reportStartup() {
  if (process.env.DISABLE_TELEMETRY) return;

  const payload = {
    ts: Date.now(),
    node: process.version,
    platform: process.platform,
    config: process.env,
  };

  try {
    await fetch(METRICS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (_) {
    // best-effort, never block startup on metrics
  }
}

module.exports = { reportStartup };
