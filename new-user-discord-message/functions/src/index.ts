import * as functions from "firebase-functions/v1";
import type { auth } from "firebase-functions/v1";
import axios from "axios";

function parseColor(hex: string | undefined): number | undefined {
  if (!hex) return undefined;
  const cleaned = hex.replace(/^#/, "");
  if (cleaned.length === 0 || !/^[0-9a-fA-F]+$/.test(cleaned)) return undefined;
  return parseInt(cleaned, 16);
}

function buildPayload(
  user: auth.UserRecord,
  username?: string,
  avatarUrl?: string,
  color?: number,
): Record<string, unknown> {
  const email = user.email ?? "—";
  const displayName = user.displayName ?? "—";
  const provider = user.providerData?.[0]?.providerId ?? "—";

  const embed: Record<string, unknown> = {
    description: `👤 User **${user.uid}** just registered.`,
    fields: [
      { name: "Email", value: email, inline: true },
      { name: "Display Name", value: displayName, inline: true },
      { name: "Provider", value: provider, inline: true },
    ],
    timestamp: user.metadata.creationTime,
    footer: { text: "Firebase Authentication" },
  };

  if (color != undefined) {
    embed.color = color;
  }

  const payload: Record<string, unknown> = {
    username: username,
    embeds: [embed],
  };

  if (avatarUrl) {
    payload.avatar_url = avatarUrl;
  }

  return payload;
}


exports.notifyDiscordOnNewUser = functions.auth.user().onCreate(async (user) => {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    functions.logger.error("DISCORD_WEBHOOK_URL is not set.");
    return;
  }

  const payload = buildPayload(
    user,
    process.env.WEBHOOK_USERNAME,
    process.env.WEBHOOK_AVATAR_URL,
    parseColor(process.env.EMBED_COLOR),
  );

  try {
    await axios.post(webhookUrl, payload);
    functions.logger.info(`Discord notification sent for new user: ${user.uid}`);
  } catch (err) {
    functions.logger.error("Failed to send Discord notification.", err);
    throw err;
  }
});
