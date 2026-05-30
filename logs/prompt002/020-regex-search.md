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
| Timestamp | 2026-01-30T13:55:42.050Z |
| Arguments Count | 4 |

---

## Tool Arguments

```json
{
  "query": "^    try:$",
  "searchIn": "agent/agent.py",
  "includeContext": true,
  "maxResults": 20
}
```

---

<details>
<summary>Raw Tool Call (from LLM)</summary>

```json
{
  "type": "tool_use",
  "id": "toolu_01CL5iXW4uRnVUTnCW1NUeJ5",
  "name": "regex_search",
  "input": {
    "query": "^    try:$",
    "searchIn": "agent/agent.py",
    "includeContext": true,
    "maxResults": 20
  }
}
```

</details>

---
