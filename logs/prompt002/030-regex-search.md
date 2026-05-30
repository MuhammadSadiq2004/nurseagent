---
preview: true
title: "regex search"
---

# Step 030: Tool Call - `regex_search`

## Metadata

| Property | Value |
|----------|-------|
| Type | Tool Request |
| Tool Name | `regex_search` |
| Timestamp | 2026-01-30T13:56:03.092Z |
| Arguments Count | 3 |

---

## Tool Arguments

```json
{
  "query": "room_input_opts = RoomInputOptions",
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
  "id": "toolu_01Gg2dBM4vTo1sXbPvfq5xTV",
  "name": "regex_search",
  "input": {
    "query": "room_input_opts = RoomInputOptions",
    "searchIn": "agent/agent.py",
    "includeContext": true
  }
}
```

</details>

---
