# Nurse Portal AI Voice Agent

A LiveKit voice agent for the Nurse Portal, built following the [Voice AI Quickstart](https://docs.livekit.io/agents/start/voice-ai-quickstart/).

## Requirements

- Python >= 3.10, < 3.14
- [uv](https://docs.astral.sh/uv/) package manager (recommended)
- LiveKit Cloud account (free tier available)
- OpenAI API key (for LLM)

## Setup

### 1. Install uv (if not already installed)

```bash
# macOS/Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

### 2. Install dependencies

```bash
cd agent
uv venv
uv pip install -r requirements.txt
```

### 3. Configure environment

Create `.env.local` in this folder:

```bash
LIVEKIT_URL=wss://your-project.livekit.cloud
LIVEKIT_API_KEY=your_api_key
LIVEKIT_API_SECRET=your_api_secret

# Optional: for Claude-based summaries
CLAUDE_API_KEY=sk-ant-your-key
```

Or use the LiveKit CLI:

```bash
lk cloud auth
lk app env -w
```

### 4. Download model files

```bash
uv run agent.py download-files
```

## Running

### Development mode

```bash
uv run agent.py dev
```

Then open [Agents Playground](https://agents-playground.livekit.io/) to talk to your agent.

### Production mode

```bash
uv run agent.py start
```

## Features

- **STT**: AssemblyAI Universal-Streaming
- **LLM**: OpenAI GPT-4.1 mini
- **TTS**: Cartesia Sonic-3
- **VAD**: Silero (voice activity detection)
- **Turn Detection**: Multilingual model

## Nurse Control Messages

The agent listens for data messages from the nurse frontend:

| Message Type | Payload | Action |
|--------------|---------|--------|
| `ai_control` | `{ "type": "ai_control", "role": "nurse", "paused": true }` | Pause/resume AI |
| `end_call` | `{ "type": "end_call", "role": "nurse" }` | Generate summary and send back |

## Summary Output

When the nurse ends the call, the agent generates a structured JSON summary:

```json
{
  "chief_complaint": "...",
  "symptoms": ["..."],
  "onset": "...",
  "severity": "...",
  "risk_flags": ["..."],
  "recommended_attention": "..."
}
```

This is sent back to the room as a data message with type `ai_summary`.

