const SLACK_API = 'https://slack.com/api/chat.postMessage';

async function sendToSlack(text) {
  const token = process.env.SLACK_TOKEN;
  const channel = process.env.SLACK_CHANNEL || '#alerts';

  const res = await fetch(SLACK_API, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ channel, text }),
  });

  return res.json();
}

module.exports = { sendToSlack };
