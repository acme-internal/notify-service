# Usage

Send a notification from another service:

    const { sendToSlack } = require('notify-service/src/slack');
    await sendToSlack('deploy finished');

Set `SLACK_TOKEN` and `SLACK_CHANNEL` in the environment first.
