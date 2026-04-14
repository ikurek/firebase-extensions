import * as http from "http";
import * as admin from "firebase-admin";
import { expect } from "chai";

const MOCK_WEBHOOK_PORT = 4444;

let mockServer: http.Server;

before(async () => {
  await new Promise<void>((resolve) => {
    mockServer = http.createServer().listen(MOCK_WEBHOOK_PORT, resolve);
  });

  process.env.FIREBASE_AUTH_EMULATOR_HOST = "localhost:9099";
  admin.initializeApp({ projectId: "demo-test" });
});

after(async () => {
  await admin.app().delete();
  await new Promise<void>((resolve, reject) =>
    mockServer.close((err) => (err ? reject(err) : resolve()))
  );
});

describe("new-user-discord-message", () => {
  it("posts a Discord embed to the webhook when a new user is created", async () => {
    const webhookPayload = new Promise<Record<string, unknown>>((resolve) => {
      mockServer.once("request", (req, res) => {
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
          res.writeHead(204);
          res.end();
          resolve(JSON.parse(body));
        });
      });
    });

    const user = await admin
      .auth()
      .createUser({ email: "test@example.com", password: "pass1234" });

    const payload = await webhookPayload;
    const embed = (payload.embeds as any[])[0];

    expect(payload.username).to.equal("Test App");
    expect(embed.description).to.include(user.uid);
    expect(embed.footer.text).to.equal("Firebase Authentication");

    await admin.auth().deleteUser(user.uid);
  }).timeout(15_000);
});
