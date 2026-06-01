# Setup Guide

## Prerequisites

- Docker & Docker Compose
- Node.js 20+
- Python 3.10+ (for Presidio recognizer development)
- LINE Messaging API channel (for production use)
- OpenAI API key (or compatible provider)

## Step 1: Clone & Configure

```bash
git clone https://github.com/<your-username>/eduops-line-ai-stack.git
cd eduops-line-ai-stack
cp .env.example .env
```

Edit `.env` with your actual keys. Never commit `.env` to git.

## Step 2: Start Glue Services

```bash
docker compose up -d
```

This starts:
- Presidio Analyzer (port 5002)
- Presidio Anonymizer (port 5001)
- n8n (port 5678)
- Langfuse (port 3001)
- PostgreSQL for Langfuse

## Step 3: Set Up Dify

Dify is started separately. Follow [Dify's official docs](https://docs.dify.ai/) to install.

Once running:
1. Import `dify/parent-reply-draft-agent.yml`
2. Import `dify/class-feedback-generator.yml`
3. Note the API base URL and app tokens
4. Update `.env` with `DIFY_API_BASE` and `DIFY_APP_TOKEN`

## Step 4: Set Up RAGFlow (Optional)

RAGFlow provides RAG capabilities for class materials. Follow [RAGFlow docs](https://ragflow.io/) to install.

## Step 5: Configure n8n

1. Open n8n at `http://localhost:5678`
2. Import workflow JSONs from `n8n/`:
   - `parent-message-flow.json` — main parent communication flow
   - `class-report-flow.json` — weekly class report generation
   - `trial-followup-flow.json` — trial class follow-up
3. Update environment variables in n8n to match your `.env`
4. Activate the workflows

## Step 6: Test Presidio Recognizers

```bash
pip install -r presidio/requirements.txt
python presidio/tw_recognizers.py
```

Expected output:
```
Original:  家長王小明希望老師回電 0912-345-678，LINE @moosie123
Anonymized: 家長PARENT_A希望老師回電 PHONE_REDACTED，LINE LINE_REDACTED
```

## Step 7: Run Evals

```bash
cd evals
node run-evals.mjs
```

## Step 8: LINE Webhook (Production)

For production:
1. Set up a LINE Messaging API channel
2. Deploy the webhook server (or use n8n's built-in webhook)
3. Set the webhook URL in LINE Developer Console
4. Update `.env` with `LINE_CHANNEL_ACCESS_TOKEN` and `LINE_CHANNEL_SECRET`

```bash
# Development
node line/webhook-server.mjs

# Or with PM2
pm2 start line/webhook-server.mjs --name eduops-webhook
```

## Troubleshooting

### Presidio containers won't start
Check if ports 5001/5002 are already in use: `lsof -i :5001`

### n8n can't reach Presidio
Ensure you're using Docker service names (e.g., `http://presidio-analyzer:3000`) when n8n runs inside Docker.

### Langfuse DB connection failed
Check that `langfuse-db` container is healthy: `docker compose ps`
