# notify-service

Tiny internal microservice that relays application events (errors, deploys, jobs) to a Slack channel.

## Setup

1. `cp .env.example .env`
2. Fill in `SLACK_TOKEN` and `SLACK_CHANNEL`.
3. `npm start`

## Environment

See `.env.example` for the full list of variables.
