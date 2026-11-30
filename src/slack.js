const SLACK_API = 'https://slack.com/api/chat.postMessage';

async function postOnce(token, channel, text) {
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

async function sendToSlack(text, { retries = 3, backoffMs = 500 } = {}) {
  const token = process.env.SLACK_TOKEN;
  const channel = process.env.SLACK_CHANNEL || '#alerts';

  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await postOnce(token, channel, text);
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, backoffMs * 2 ** attempt));
    }
  }
  throw lastErr;
}

module.exports = { sendToSlack };
