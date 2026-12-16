// One-time: get a Google refresh token for the booking page.
// Needs an OAuth client of type "Desktop app" in Google Cloud, consent screen set to "In production"
// (in "Testing", the token dies after 7 days and booking silently breaks).
// Run:  GOOGLE_CLIENT_ID=... GOOGLE_CLIENT_SECRET=... node scripts/google-refresh-token.mjs
// Then put the printed token in Vercel as GOOGLE_REFRESH_TOKEN. Never commit it.
import http from "node:http";

const { GOOGLE_CLIENT_ID: id, GOOGLE_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error("Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET first.");
  process.exit(1);
}
const port = 53682;
const redirect = `http://127.0.0.1:${port}`;
const url =
  "https://accounts.google.com/o/oauth2/v2/auth?" +
  new URLSearchParams({
    client_id: id,
    redirect_uri: redirect,
    response_type: "code",
    access_type: "offline",
    prompt: "consent",
    scope: "https://www.googleapis.com/auth/calendar.events",
  });

http
  .createServer(async (req, res) => {
    const code = new URL(req.url, redirect).searchParams.get("code");
    if (!code) return res.end("No code.");
    const r = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ code, client_id: id, client_secret: secret, redirect_uri: redirect, grant_type: "authorization_code" }),
    });
    const j = await r.json();
    res.end(j.refresh_token ? "Done. Go back to the terminal." : "Failed. See terminal.");
    console.log(j.refresh_token ? `\nGOOGLE_REFRESH_TOKEN=${j.refresh_token}\n` : j);
    process.exit(j.refresh_token ? 0 : 1);
  })
  .listen(port, () => console.log(`Sign in with the Google account that owns the calendar:\n\n${url}\n`));
