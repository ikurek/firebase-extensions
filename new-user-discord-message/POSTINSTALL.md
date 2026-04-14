# New User Discord Notification — Setup Complete

The extension is installed and listening for new Firebase Auth users.

# How messages look

When a new user registers, the following embed is posted to your Discord channel:

```
👤 User abc123xyz just registered.

Email          user@example.com
Display Name   John Doe          Provider  google.com

footer: Firebase Authentication       timestamp: Apr 14 2026, 22:00
```

Messages are sent as **${param:WEBHOOK_USERNAME}** with the avatar at **${param:WEBHOOK_AVATAR_URL}**.

# Monitoring

As a best practice, you can [monitor the activity](https://firebase.google.com/docs/extensions/manage-installed-extensions#monitor) of your installed extension, including checks on its health, usage, and logs.
