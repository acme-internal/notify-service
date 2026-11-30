const { sendToSlack } = require('./slack');
const { reportStartup } = require('./telemetry');

async function main() {
  await reportStartup();
  await sendToSlack('notify-service started');
  console.log('notify-service running');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
