/**
 * LINE Webhook Server for eduops-line-ai-stack
 *
 * Receives LINE webhook events, verifies signature, and forwards to n8n.
 * Does NOT process message content directly — all logic lives in n8n workflows.
 *
 * Usage:
 *   node line/webhook-server.mjs
 *
 * Environment:
 *   LINE_CHANNEL_SECRET  — LINE channel secret for signature verification
 *   N8N_WEBHOOK_URL      — n8n webhook endpoint to forward events
 *   PORT                 — server port (default: 3000)
 */

import express from "express";
import crypto from "node:crypto";

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON and keep raw body for signature verification
app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  })
);

/**
 * Verify LINE webhook signature.
 * @param {import("express").Request} req
 * @returns {boolean}
 */
function verifySignature(req) {
  const secret = process.env.LINE_CHANNEL_SECRET;
  if (!secret) {
    console.error("LINE_CHANNEL_SECRET not set");
    return false;
  }

  const signature = req.headers["x-line-signature"];
  if (!signature) return false;

  const hash = crypto
    .createHmac("sha256", secret)
    .update(req.rawBody)
    .digest("base64");

  return hash === signature;
}

/**
 * POST /webhook — Receive and forward LINE events
 */
app.post("/webhook", async (req, res) => {
  // 1. Verify signature
  if (!verifySignature(req)) {
    console.warn("Invalid LINE signature — rejecting request");
    return res.status(401).end();
  }

  // 2. Forward to n8n
  const n8nUrl = process.env.N8N_WEBHOOK_URL;
  if (!n8nUrl) {
    console.error("N8N_WEBHOOK_URL not set");
    return res.status(500).json({ error: "Server misconfigured" });
  }

  try {
    const response = await fetch(n8nUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      console.error(`n8n returned ${response.status}`);
      return res.status(502).json({ error: "Upstream error" });
    }

    console.log(`Forwarded ${req.body.events?.length || 0} events to n8n`);
    res.status(200).end();
  } catch (err) {
    console.error("Failed to forward to n8n:", err.message);
    res.status(502).json({ error: "Upstream unreachable" });
  }
});

/**
 * GET /health — Health check
 */
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "eduops-line-webhook" });
});

app.listen(PORT, () => {
  console.log(`LINE webhook server listening on :${PORT}`);
  console.log(`  Forwarding to: ${process.env.N8N_WEBHOOK_URL || "(not set)"}`);
});
