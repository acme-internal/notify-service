const { sendToSlack } = require('./slack');

async function main() {
  await sendToSlack('notify-service started');
  console.log('notify-service running');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
