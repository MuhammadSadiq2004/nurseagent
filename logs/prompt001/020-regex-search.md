---
preview: true
title: "regex search"
---

# Step 020: Tool Call - `regex_search`

## Metadata

| Property | Value |
|----------|-------|
| Type | Tool Request |
| Tool Name | `regex_search` |
| Timestamp | 2026-01-30T13:53:32.428Z |
| Arguments Count | 3 |

---

## Tool Arguments

```json
{
  "query": "async def capture_patient_audio_for_whisper",
  "searchIn": "agent/agent.py",
  "includeContext": true
}
```

---

<details>
<summary>Raw Tool Call (from LLM)</summary>

```json
{
  "type": "tool_use",
  "id": "toolu_01LSjMUDtuG85d9GHKRPdfy4",
  "name": "regex_search",
  "input": {
    "query": "async def capture_patient_audio_for_whisper",
    "searchIn": "agent/agent.py",
    "includeContext": true
  }
}
```

</details>

---
