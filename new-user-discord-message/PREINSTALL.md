# New User Discord Notification

Use this extension to automatically notify a Discord channel whenever a new user registers in your Firebase Authentication.

## Before you begin

You'll need a Discord webhook URL:

1. Open your Discord channel settings.
2. Go to **Integrations > Webhooks**.
3. Click **New Webhook**, select the target channel, and copy the webhook URL.

## How it works

When a new user is created in Firebase Authentication (via any sign-in method), this extension triggers a Cloud Function that posts a rich embed message to your Discord channel. The embed includes:

- The new user's **UID**
- **Email address**
- **Display name**
- **Sign-in provider** (e.g. `google.com`, `password`)
- **Registration timestamp**

## Configuration parameters

| Parameter | Required | Default | Description |
|---|---|---|---|
| `DISCORD_WEBHOOK_URL` | ✅ | — | Webhook URL from your Discord server settings |
| `WEBHOOK_USERNAME` | ✅ | `Firebase Auth` | Name shown as the message sender in Discord |
| `WEBHOOK_AVATAR_URL` | ✅ | Firebase logo | Avatar image shown next to the message |
| `EMBED_COLOR` | ✅ | `#FFC400` | Hex color for the embed's left accent bar |

# Billing

This extension uses Firebase/Google Cloud services that may have associated charges:

- Cloud Functions
- Secret Manager (for the webhook URL)

A paid-tier billing plan is required because this extension makes outbound network requests to Discord. [Learn more about Firebase billing.](https://firebase.google.com/pricing)
