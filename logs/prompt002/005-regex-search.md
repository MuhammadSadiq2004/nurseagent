---
preview: true
title: "regex search"
---

# Step 005: Tool Call - `regex_search`

## Metadata

| Property | Value |
|----------|-------|
| Type | Tool Request |
| Tool Name | `regex_search` |
| Timestamp | 2026-01-30T13:55:25.424Z |
| Arguments Count | 4 |

---

## Tool Arguments

```json
{
  "query": "try:\\s*\\n.*await ensure_patient_audio_subscription",
  "searchIn": "agent/agent.py",
  "includeContext": true,
  "maxResults": 5
}
```

---

<details>
<summary>Raw Tool Call (from LLM)</summary>

```json
{
  "type": "tool_use",
  "id": "toolu_01Nt9GjmMeLWSimNT8fCCuuL",
  "name": "regex_search",
  "input": {
    "query": "try:\\s*\\n.*await ensure_patient_audio_subscription",
    "searchIn": "agent/agent.py",
    "includeContext": true,
    "maxResults": 5
  }
}
```

</details>

---
