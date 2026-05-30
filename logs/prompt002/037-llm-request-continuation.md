---
preview: true
title: "llm request continuation"
---

# Step 037: LLM Request (Continuation)

## Metadata

| Property | Value |
|----------|-------|
| Type | LLM Request (Continuation) |
| Timestamp | 2026-01-30T13:56:18.225Z |

---

## Request Parameters

| Parameter | Value |
|-----------|-------|
| Model | `claude-sonnet-4-5` |
| Max Tokens | 44096 |
| Temperature | default |
| Messages Count | 38 |
| Tools Available | 9 |

---

## Conversation History (Full Role/Content Format)

**Message Flow:** user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user → assistant → user
**Total Messages:** 38

### Full Message History

#### Message 1: `user`

```text
File: d:\office work\demo\agent\agent.py
Language: python
Context around cursor:
```python
"""
Nurse Portal AI Voice Agent
Using OpenAI Realtime API for speech-to-speech (faster, more natural)

Documentation:
- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime
- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/

Modes:
1. AI Mode (default): AI speaks to patient, nurse mic disabled
2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis
```

Question: See agent.py and I do not know why transcription is not working see logs [Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] ✓✓✓ Post-session-start anti-echo check completed
[Agent] ⚠️ Post-start verification:
[Agent]   - RoomInputOptions participant_identity: patient-p3
[Agent]   - Patient participant identity: patient-p3
[Agent]   ✅ MATCH - RoomInputOptions correctly configured!
[Agent] ⚠️ Session audio input verification:
[Agent]   - Session room: Not set
[Agent]   - Session agent: Not set
[Agent]   - Session room_input_options: Not set
[Agent] ============================================================
[Agent] 📊 DIAGNOSTIC SUMMARY:
[Agent]   ✓ Patient participant: patient-p3
[Agent]   ✓ RoomInputOptions: listening to patient-p3
[Agent]   ✓ Patient audio tracks: 1
[Agent]     - TR_AM9YdGDc22zNFH: muted=False, subscribed=True
[Agent] ============================================================
[Agent] 🔊 PATIENT INSTRUCTIONS:
[Agent]   1. Make sure microphone is enabled (not muted)
[Agent]   2. Speak clearly into microphone
[Agent]   3. Wait for AI to respond
[Agent] 🔊 EXPECTED LOGS WHEN PATIENT SPEAKS:
[Agent]   → 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT
[Agent]   → 🎤🎤🎤 PATIENT STARTED SPEAKING
[Agent]   → 🎤🎤🎤 PATIENT STOPPED SPEAKING
[Agent]   → 🔊 Patient speech detected: '...'
[Agent] ============================================================
[Agent] 🔇🔇🔇 Local audio track published TR_AMbrrNjHxTXPAe - immediately preventing echo...
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] Checking patient audio tracks: 1 found
[Agent] ✓ Track TR_AM9YdGDc22zNFH is already subscribed
[Agent] ✓ Patient audio track TR_AM9YdGDc22zNFH is NOT muted
[Agent] 📊 Current transcript: 0 messages
[Agent] ⚠️ Transcript is empty - waiting for patient to speak...
[Agent] ⚠️ Summary/diagnosis will only generate after conversation starts
[Agent] ✓ Started continuous echo prevention task (checks every 1 second)
[Agent] ✓ Started periodic audio diagnostics (every 10s)
[Agent] 📢 Initial greeting instruction prepared
[Agent] ✓ Agent instructions already include greeting guidance
[Agent] 🔊 Agent will greet patient when patient speaks
[Agent] The agent's instructions include: greet warmly, introduce yourself, ask how they're feeling
[Agent] Session running - AI Mode active
[Agent] - AI speaks to patient, nurse mic disabled
[Agent] - When nurse takes over: AI listens, generates diagnosis
[Agent] Patient participant: patient-p3
[Agent] Listening for patient speech...
[Agent] ✓✓✓ Started extremely aggressive anti-echo check (every 0.2s)
[Agent] ✓ Started periodic participant audit (every 5s)
[Agent] ✓ Started periodic audio subscription check
[Agent] Patient has 1 audio track(s)
[Agent]   - Track: TR_AM9YdGDc22zNFH, muted: False, subscribed: True
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #5 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #10 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #15 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #20 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #25 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 📊 Periodic check: Track TR_AM9YdGDc22zNFH
[Agent]    muted=False, subscribed=True
[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍
[Agent] 🔍 Local participant: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 AGENT FOUND: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Audio tracks: 0
[Agent] 🔍   - Subscribed tracks: 0 (CAUSES ECHO IF > 0)
[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #30 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #35 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #40 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #45 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #50 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 📊 Periodic check: Track TR_AM9YdGDc22zNFH
[Agent]    muted=False, subscribed=True
[Agent] ⚠️ [DIAGNOSTIC] Patient has 1 audio track(s)
[Agent] ⚠️ [DIAGNOSTIC] Track TR_AM9YdGDc22zNFH: muted=False, subscribed=True
[Agent] ⚠️ [DIAGNOSTIC] No transcription yet - audio may not be reaching session
[Agent] ⚠️ [DIAGNOSTIC] Expected events when patient speaks:
[Agent]      1. 🎵 AUDIO DATA RECEIVED FROM PATIENT
[Agent]      2. 🎤 PATIENT STARTED SPEAKING
[Agent]      3. 🎤 PATIENT STOPPED SPEAKING
[Agent]      4. 🔊 PATIENT SPEECH COMMITTED
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍
[Agent] 🔍 Local participant: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 AGENT FOUND: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Audio tracks: 0
[Agent] 🔍   - Subscribed tracks: 0 (CAUSES ECHO IF > 0)
[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #55 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #60 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #65 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍 Periodic anti-echo check #70 (every 0.2s)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍
[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb
[Agent] 🔍 Total remote participants: 3
[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd
[Agent] 🔍   - Has 0 audio track(s)
[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍
[Agent] 🔍 Total agent audio tracks found: 0
[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0
[Agent] 🔍 Unsubscribed tracks: 0
[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍 also
```

---

#### Message 2: `assistant`

**Text Block:**

```text
Looking at your logs, I can see the issue: **the agent is not receiving any audio data from the patient**. The logs show:

- ✅ Patient participant exists (`patient-p3`)
- ✅ Patient has 1 audio track (`TR_AM9YdGDc22zNFH`)
- ✅ Track is subscribed and not muted
- ❌ **But no audio data is being received** (missing the expected logs like `🎵 AUDIO DATA RECEIVED FROM PATIENT`)

Let me examine the agent code to identify the root cause:
```

**Tool Use:** `read_file` (ID: toolu_012NmTUJ6G8B5pVkRYwVuevT)

**Arguments:**

```json
{
  "path": "d:\\office work\\demo\\agent\\agent.py"
}
```

---

#### Message 3: `user`

**Tool Result:** toolu_012NmTUJ6G8B5pVkRYwVuevT
**Status:** ✅ Success

**Content:**

```text
"""
Nurse Portal AI Voice Agent
Using OpenAI Realtime API for speech-to-speech (faster, more natural)

Documentation:
- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime
- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/

Modes:
1. AI Mode (default): AI speaks to patient, nurse mic disabled
2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis

Configuration:
- Model: gpt-4o-realtime-preview (OpenAI Realtime API)
- Voice: shimmer (natural English voice)
- Instructions: Set via Agent class (not RealtimeModel)
- VAD: Silero for voice activity detection
"""

from dotenv import load_dotenv
import os
import json
import asyncio
import httpx
import time
import io
import wave
from typing import Optional

from livekit import agents, rtc
from livekit.agents import AgentSession, Agent, RoomInputOptions
from livekit.plugins import openai as livekit_openai, silero
import openai  # Direct OpenAI client for Whisper API

load_dotenv(".env.local")

CLAUDE_API_KEY = os.getenv("CLAUDE_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

# Check for required API keys
if not OPENAI_API_KEY:
    print("[Agent] WARNING: OPENAI_API_KEY not set! Agent will not be able to respond.")
    print("[Agent] Please set OPENAI_API_KEY in your .env.local file")

# Initialize OpenAI client for Whisper transcription
openai_client = None
if OPENAI_API_KEY:
    openai_client = openai.AsyncOpenAI(api_key=OPENAI_API_KEY)
    print("[Agent] ✓ OpenAI client initialized for Whisper transcription")
else:
    print("[Agent] ⚠️ OpenAI client not initialized - Whisper transcription will not work")

async def _generate_json_with_openai(system_prompt: str, user_content: str, *, model: str = "gpt-4o-mini", max_tokens: int = 1024) -> dict | None:
    """Generate a JSON object using OpenAI Chat Completions (fallback when Claude is not available)."""
    if not OPENAI_API_KEY:
        print("[Agent] OPENAI_API_KEY not set, cannot use OpenAI fallback for JSON generation")
        return None

    try:
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {OPENAI_API_KEY}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": model,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_content},
                    ],
                    "response_format": {"type": "json_object"},
                    "temperature": 0.2,
                    "max_tokens": max_tokens,
                },
                timeout=30.0,
            )
            data = resp.json()
            content = (
                data.get("choices", [{}])[0]
                .get("message", {})
                .get("content")
            )
            if content:
                return json.loads(content)
    except Exception as e:
        print(f"[Agent] OpenAI JSON fallback error: {e}")

    return None


# ---------- Claude helper for differential diagnosis ----------

async def generate_differential_diagnosis(transcript: list[str], patient_data: dict) -> dict | None:
    """Call Claude to generate differential diagnosis based on symptoms."""
    if not CLAUDE_API_KEY and not OPENAI_API_KEY:
        print("[Agent] No Claude/OpenAI key available, skipping differential diagnosis")
        return None

    system_prompt = """You are a clinical decision support assistant.
Based on the patient's symptoms, medical history, and vitals, generate a differential diagnosis.

Return ONLY valid JSON in this exact schema:
{
  "identified_symptoms": ["symptom1", "symptom2"],
  "differential_diagnosis": [
    {
      "condition": "Condition Name",
      "probability": "high/medium/low",
      "reasoning": "Brief explanation why this condition is considered",
      "red_flags": ["any urgent warning signs"]
    }
  ],
  "recommended_tests": ["test1", "test2"],
  "urgency_level": "routine/urgent/emergent",
  "clinical_notes": "Brief note for the nurse"
}

Consider:
- Patient's age and existing conditions
- Current medications (drug interactions)
- Known allergies
- Current vitals (abnormalities)
- Symptom onset and progression
- Red flags requiring immediate attention

List up to 5 most likely conditions in order of probability."""

    user_content = f"""
=== PATIENT DATA ===
Name: {patient_data.get('patientName', 'Unknown')}
Age: {patient_data.get('patientAge', 'Unknown')}
Known Conditions: {', '.join(patient_data.get('conditions', [])) or 'None'}

=== CURRENT VITALS ===
Blood Pressure: {patient_data.get('vitals', {}).get('bp', 'N/A')} mmHg
Blood Sugar: {patient_data.get('vitals', {}).get('sugar', 'N/A')} mg/dL
Heart Rate: {patient_data.get('vitals', {}).get('heartRate', 'N/A')} bpm
SpO2: {patient_data.get('vitals', {}).get('spo2', 'N/A')}%

=== MEDICAL HISTORY ===
Medications: {', '.join(patient_data.get('medicalHistory', {}).get('medications', [])) or 'None'}
Allergies: {', '.join(patient_data.get('medicalHistory', {}).get('allergies', [])) or 'None'}
Previous Notes: {patient_data.get('medicalHistory', {}).get('notes', 'None')}

=== CONVERSATION TRANSCRIPT ===
{chr(10).join(transcript)}

Based on the symptoms discussed in the conversation, provide a differential diagnosis.
"""

    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.
    if CLAUDE_API_KEY:
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.post(
                    "https://api.anthropic.com/v1/messages",
                    headers={
                        "x-api-key": CLAUDE_API_KEY,
                        "content-type": "application/json",
                        "anthropic-version": "2023-06-01",
                    },
                    json={
                        "model": "claude-sonnet-4-20250514",
                        "max_tokens": 1024,
                        "system": system_prompt,
                        "messages": [{"role": "user", "content": user_content}],
                    },
                    timeout=30.0,
                )
                data = resp.json()
                text_block = next((c for c in data.get("content", []) if c.get("type") == "text"), None)
                if text_block and text_block.get("text"):
                    return json.loads(text_block["text"])
        except Exception as e:
            print(f"[Agent] Differential diagnosis error (Claude): {e}")

    # OpenAI fallback
    return await _generate_json_with_openai(system_prompt, user_content, model="gpt-4o-mini", max_tokens=1200)

    return None


# ---------- Claude helper for structured summary ----------

async def build_summary_with_claude(transcript: list[str], patient_data: dict) -> dict | None:
    """Call Claude to generate a structured symptom summary."""
    if not CLAUDE_API_KEY and not OPENAI_API_KEY:
        print("[Agent] No Claude/OpenAI key available, skipping summary")
        return None

    system_prompt = """
You are a clinical symptom-collection assistant.
Return ONLY valid JSON in this schema, no extra keys or comments:
{
  "chief_complaint": "",
  "symptoms": [],
  "onset": "",
  "severity": "",
  "risk_flags": [],
  "recommended_attention": ""
}
"""

    user_content = f"""
Patient Data: {json.dumps(patient_data)}

Transcript:
{chr(10).join(transcript)}
"""

    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.
    if CLAUDE_API_KEY:
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.post(
                    "https://api.anthropic.com/v1/messages",
                    headers={
                        "x-api-key": CLAUDE_API_KEY,
                        "content-type": "application/json",
                        "anthropic-version": "2023-06-01",
                    },
                    json={
                        "model": "claude-sonnet-4-20250514",
                        "max_tokens": 512,
                        "system": system_prompt,
                        "messages": [{"role": "user", "content": user_content}],
                    },
                    timeout=30.0,
                )
                data = resp.json()
                text_block = next((c for c in data.get("content", []) if c.get("type") == "text"), None)
                if text_block and text_block.get("text"):
                    return json.loads(text_block["text"])
        except Exception as e:
            print(f"[Agent] Claude summary error (Claude): {e}")

    # OpenAI fallback
    return await _generate_json_with_openai(system_prompt, user_content, model="gpt-4o-mini", max_tokens=700)

    return None


# ---------- Build context-aware instructions ----------

def build_agent_instructions(patient_data: dict) -> str:
    """Build dynamic instructions with patient context."""
    
    name = patient_data.get("patientName", "the patient")
    age = patient_data.get("patientAge", "unknown")
    conditions = patient_data.get("conditions", [])
    vitals = patient_data.get("vitals", {})
    history = patient_data.get("medicalHistory", {})
    
    # Format conditions
    conditions_str = ", ".join(conditions) if conditions else "None recorded"
    
    # Format vitals
    vitals_str = f"""
    - Blood Pressure: {vitals.get('bp', 'N/A')} mmHg
    - Blood Sugar: {vitals.get('sugar', 'N/A')} mg/dL
    - Heart Rate: {vitals.get('heartRate', 'N/A')} bpm
    - SpO2: {vitals.get('spo2', 'N/A')}%"""
    
    # Format medical history
    medications = history.get("medications", [])
    medications_str = ", ".join(medications) if medications else "None"
    
    allergies = history.get("allergies", [])
    allergies_str = ", ".join(allergies) if allergies else "None known"
    
    last_visit = history.get("lastVisit", "Unknown")
    notes = history.get("notes", "No notes available")
    
    instructions = f"""You are a clinical symptom-collection assistant for a nurse portal.

CRITICAL LANGUAGE REQUIREMENT: You MUST speak ONLY in English. All your responses must be in clear, natural English. Do not use any other language.

=== PATIENT INFORMATION ===
Name: {name}
Age: {age} years old
Known Conditions: {conditions_str}

=== CURRENT VITALS ===
{vitals_str}

=== MEDICAL HISTORY ===
Last Visit: {last_visit}
Current Medications: {medications_str}
Known Allergies: {allergies_str}
Previous Notes: {notes}

=== YOUR ROLE ===
1. ALWAYS speak in English only. Never switch languages.
2. You have full access to the patient's medical history shown above.
3. Reference their existing conditions and medications when relevant.
4. Be aware of their allergies when discussing any treatments.
5. Ask focused questions to understand their CURRENT symptoms.
6. Compare new symptoms with their known conditions.
7. Do NOT diagnose or prescribe - you are collecting information for the nurse.
8. Be empathetic but efficient.
9. Keep responses brief and conversational.
10. Pause immediately if the nurse takes over.
11. Your responses should be natural speech without formatting, emojis, or special characters.
12. If the patient is silent or muted, wait patiently. Do not fill silence with unnecessary speech.

Remember: You already know their history. Start by acknowledging them and asking about their current concerns. SPEAK ONLY IN ENGLISH."""

    return instructions


def build_initial_greeting(patient_data: dict) -> str:
    """Build a personalized initial greeting based on patient data."""
    
    name = patient_data.get("patientName", "there")
    conditions = patient_data.get("conditions", [])
    history = patient_data.get("medicalHistory", {})
    last_visit = history.get("lastVisit", None)
    
    # Build context-aware greeting instructions - MUST BE IN ENGLISH
    greeting = "SPEAK IN ENGLISH ONLY. "
    greeting += f"Greet {name} warmly by name in English. "
    greeting += "Introduce yourself as the AI assistant helping the nurse today. "
    
    if last_visit:
        greeting += f"Mention that you can see their last visit was on {last_visit}. "
    
    if conditions:
        condition_mention = conditions[0] if len(conditions) == 1 else "their conditions"
        greeting += f"Acknowledge that you're aware of their medical history including {condition_mention}. "
    
    greeting += "Ask what brings them in today or how they're feeling. "
    greeting += "Keep it warm but brief - one or two sentences max. Remember: ENGLISH ONLY."
    
    return greeting


# ---------- Nurse Assistant Agent ----------

class NurseAssistant(Agent):
    def __init__(self, patient_data: dict) -> None:
        # Build context-aware instructions with patient data
        instructions = build_agent_instructions(patient_data)
        
        super().__init__(instructions=instructions)
        
        self.transcript: list[str] = []
        self.patient_data: dict = patient_data
        self.paused: bool = False  # True when nurse has taken over
        self.nurse_speaking: bool = False  # For auto-silence feature
        self.last_diagnosis_count: int = 0
        self.diagnosis_in_progress: bool = False
        self.takeover_transcript_start: int = 0  # Track where nurse takeover started
        self.last_summary_count: int = 0
        self.summary_in_progress: bool = False
        self.last_report_ts: float = 0.0


# ---------- Agent Entrypoint ----------

async def entrypoint(ctx: agents.JobContext):
    """Main agent session handler using OpenAI Realtime API."""
    print(f"[Agent] ===== ENTRYPOINT CALLED =====")
    # IMPORTANT: Connect to the room as the very first async operation.
    # LiveKit expects job_ctx.connect() to be called promptly.
    # Use SUBSCRIBE_NONE to prevent subscribing to all audio (including other agents)
    # We'll manually subscribe only to patient/nurse audio
    await ctx.connect(auto_subscribe=agents.AutoSubscribe.SUBSCRIBE_NONE)
    print(f"[Agent] ✓ Connected to room: {ctx.room.name}")
    print(f"[Agent] ⚠️ Using SUBSCRIBE_NONE to prevent subscribing to agent audio (prevents echo)")


    # --- Prevent double agent: check for existing agent participants ---
    # IMPORTANT: Only check for speaking agents, not transcription-only services
    # Transcription models don't create speaking participants, so they're safe
    local_participant = getattr(ctx.room, "local_participant", None)
    my_identity = local_participant.identity if local_participant else None
    print(f"[Agent] 🔍 Checking for existing agents. My identity: {my_identity}")
    print(f"[Agent] 🔍 Remote participants: {[p.identity for p in ctx.room.remote_participants.values()]}")
    
    # Only check for agents that can SPEAK (not transcription-only services)
    # Look for participants with "agent" in identity that are NOT transcription services
    agent_participants = []
    for p in ctx.room.remote_participants.values():
        if not p.identity:
            continue
        # Skip if it's our own identity
        if my_identity and p.identity == my_identity:
            continue
        # Check if it's an agent (but not a transcription-only service)
        identity_lower = p.identity.lower()
        if "agent" in identity_lower and "transcribe" not in identity_lower:
            agent_participants.append(p)
            print(f"[Agent] 🔍 Found potential agent: {p.identity}")
    
    if agent_participants:
        print("[Agent] ❌ Another speaking agent participant is already present in the room! Only one agent instance is allowed.")
        print(f"[Agent] Found agent(s): {[p.identity for p in agent_participants]}")
        print("[Agent] Exiting to prevent double agent/voice issue.")
        # Gracefully exit by raising SystemExit (allows cleanup)
        raise SystemExit("Double agent detected - exiting to prevent double voice")
    else:
        print("[Agent] ✅ No conflicting agents found. Proceeding with agent initialization.")

    # Safe room diagnostics after connection
    try:
        # Room.sid might be a property or coroutine, handle both cases
        room_sid = ctx.room.name  # Use room name instead of sid to avoid coroutine issue
    except Exception as e:
        room_sid = f"<error reading room name: {e}>"
    print(f"[Agent] Room Name: {room_sid}")
    print(f"[Agent] Current participants: {[p.identity for p in ctx.room.remote_participants.values()]}")

    # Set agent identity to be easily identifiable
    local_participant = getattr(ctx.room, "local_participant", None)
    
    # CRITICAL: Log all participants and their audio tracks to debug double voice
    print(f"[Agent] 🔍🔍🔍 INITIAL PARTICIPANT AUDIO TRACK AUDIT 🔍🔍🔍")
    print(f"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}")
    for participant in ctx.room.remote_participants.values():
        if not participant or not participant.identity:
            continue
        audio_tracks = {
            k: v for k, v in participant.track_publications.items() 
            if v.kind == rtc.TrackKind.KIND_AUDIO
        }
        is_agent = "agent" in participant.identity.lower()
        print(f"[Agent] 🔍 Participant: {participant.identity} (Agent: {is_agent})")
        print(f"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}")
        for track_sid, track_pub in audio_tracks.items():
            subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed if hasattr(track_pub, 'subscribed') else 'N/A'
            print(f"[Agent] 🔍   - Track {track_sid}: subscribed={subscribed}, muted={track_pub.muted}")
    print(f"[Agent] 🔍🔍🔍 END INITIAL AUDIT 🔍🔍🔍")
    if local_participant:
        agent_identity = local_participant.identity
        print(f"[Agent] Local participant identity: {agent_identity}")
        print(f"[Agent] Agent should be visible as: {agent_identity}")
        # Make sure agent is visible by setting metadata (best-effort)
        try:
            await local_participant.set_metadata("AI Assistant")
            print("[Agent] ✓ Set agent metadata for visibility")
        except Exception as e:
            print(f"[Agent] Note: Could not set metadata: {e}")
        
        # CRITICAL: Unsubscribe from agent's own audio tracks to prevent echo/feedback
        # The agent should NOT listen to its own voice output
        # This will be called immediately and also periodically
        try:
            agent_audio_tracks = {
                k: v for k, v in local_participant.track_publications.items() 
                if v.kind == rtc.TrackKind.KIND_AUDIO
            }
            for track_sid, track_pub in agent_audio_tracks.items():
                # LocalTrackPublication doesn't have 'subscribed' - skip local tracks
                if hasattr(track_pub, 'subscribed') and track_pub.subscribed:
                    try:
                        if hasattr(track_pub, 'set_subscribed'):
                            result = track_pub.set_subscribed(False)
                            # If it returns a coroutine, await it; otherwise it's synchronous
                            if result is not None:
                                try:
                                    await result
                                except TypeError:
                                    # Not awaitable, that's fine - it's synchronous
                                    pass
                            print(f"[Agent] 🔇🔇🔇 Initial: Unsubscribed from own audio track {track_sid} to prevent echo")
                    except Exception:
                        # Silently handle errors
                        pass
        except Exception as e:
            print(f"[Agent] Note: Could not unsubscribe from own audio tracks: {e}")
    else:
        print("[Agent] ⚠️ WARNING: No local participant after connect!")

    # Load full patient data from room metadata
    patient_data = {
        "patientName": "Patient",
        "patientAge": 0,
        "conditions": [],
        "vitals": {"bp": 0, "sugar": 0, "heartRate": 0, "spo2": 0},
        "medicalHistory": {
            "lastVisit": "",
            "medications": [],
            "allergies": [],
            "notes": ""
        }
    }
    
    if ctx.room.metadata:
        try:
            meta = json.loads(ctx.room.metadata)
            # Update with available data
            if "patientName" in meta:
                patient_data["patientName"] = meta["patientName"]
            if "patientAge" in meta:
                patient_data["patientAge"] = meta["patientAge"]
            if "conditions" in meta:
                patient_data["conditions"] = meta["conditions"]
            if "vitals" in meta:
                patient_data["vitals"] = meta["vitals"]
            if "medicalHistory" in meta:
                patient_data["medicalHistory"] = meta["medicalHistory"]
            
            print(f"[Agent] Loaded patient data: {patient_data['patientName']}, age {patient_data['patientAge']}")
            print(f"[Agent] Conditions: {patient_data['conditions']}")
            print(f"[Agent] Vitals: {patient_data['vitals']}")
            print(f"[Agent] Medications: {patient_data['medicalHistory'].get('medications', [])}")
        except json.JSONDecodeError:
            print("[Agent] Failed to parse room metadata")

    # Create agent with patient context
    agent = NurseAssistant(patient_data)

    # Function to generate and send structured summary (during call and at end)
    async def send_summary(reason: str = "auto"):
        """Generate and send a structured symptom summary."""
        if agent.summary_in_progress:
            print(f"[Agent] ⏸️ Summary already in progress, skipping")
            return
        if len(agent.transcript) < 2:
            print(f"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping summary")
            return

        agent.summary_in_progress = True
        print(f"[Agent] 🔄 Generating symptom summary (reason: {reason})...")
        print(f"[Agent] Transcript length: {len(agent.transcript)}")

        summary = await build_summary_with_claude(agent.transcript, agent.patient_data)

        if not summary:
            print("[Agent] ⚠️ Summary generation returned None/empty")
            agent.summary_in_progress = False
            return
            
        if not ctx.room.local_participant:
            print("[Agent] ⚠️ No local participant, cannot publish")
            agent.summary_in_progress = False
            return

        payload = json.dumps({
            "type": "ai_summary",
            "summary": summary,
            "reason": reason,
            "is_partial": reason != "final",
        }).encode("utf-8")
        
        print(f"[Agent] 📤 Publishing ai_summary payload ({len(payload)} bytes)")
        try:
            # Try with topic parameter
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=True,
                topic="lk-chat"
            )
            print(f"[Agent] ✅ Published ai_summary to room (topic: lk-chat, reason: {reason})")
            print(f"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}")
        except Exception as e:
            print(f"[Agent] ❌ Error publishing summary: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            # Try without topic as fallback
            try:
                await ctx.room.local_participant.publish_data(payload, reliable=True)
                print("[Agent] ✅ Published ai_summary without topic (fallback)")
            except Exception as e2:
                print(f"[Agent] ❌ Fallback publish also failed: {e2}")

        agent.summary_in_progress = False
        agent.last_summary_count = len(agent.transcript)

    # Function to generate and send differential diagnosis
    async def send_diagnosis(reason: str = "auto"):
        """Generate and send differential diagnosis."""
        if agent.diagnosis_in_progress:
            print(f"[Agent] ⏸️ Diagnosis already in progress, skipping")
            return
        
        if len(agent.transcript) < 2:
            print(f"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping diagnosis")
            return
            
        agent.diagnosis_in_progress = True
        print(f"[Agent] 🔄 Generating differential diagnosis (reason: {reason})...")
        print(f"[Agent] Transcript length: {len(agent.transcript)}")
        
        diagnosis = await generate_differential_diagnosis(
            agent.transcript,
            agent.patient_data,
        )
        
        if not diagnosis:
            print("[Agent] ⚠️ Diagnosis generation returned None/empty")
            agent.diagnosis_in_progress = False
            return
            
        if not ctx.room.local_participant:
            print("[Agent] ⚠️ No local participant, cannot publish")
            agent.diagnosis_in_progress = False
            return
        
        payload = json.dumps({
            "type": "differential_diagnosis",
            "diagnosis": diagnosis,
            "reason": reason
        }).encode("utf-8")
        
        print(f"[Agent] 📤 Publishing differential_diagnosis payload ({len(payload)} bytes)")
        try:
            # Try with topic parameter
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=True,
                topic="lk-chat"
            )
            dx_list = diagnosis.get('differential_diagnosis', [])
            print(f"[Agent] ✅ Sent differential diagnosis: {len(dx_list)} conditions (topic: lk-chat, reason: {reason})")
            
            # Log the diagnosis
            for i, dx in enumerate(dx_list[:3]):
                print(f"[Agent]   {i+1}. {dx.get('condition')} ({dx.get('probability')})")
        except Exception as e:
            print(f"[Agent] ❌ Error publishing diagnosis: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            # Try without topic as fallback
            try:
                await ctx.room.local_participant.publish_data(payload, reliable=True)
                print("[Agent] ✅ Published differential_diagnosis without topic (fallback)")
            except Exception as e2:
                print(f"[Agent] ❌ Fallback publish also failed: {e2}")
        
        agent.diagnosis_in_progress = False
        agent.last_diagnosis_count = len(agent.transcript)

    # Function to check if we should auto-generate in-call reports (summary + diagnosis)
    async def check_auto_reports():
        """Auto-send summary + differential diagnosis during the call when enough Q&A is collected."""
        print(f"[Agent] 🔍 ===== AUTO-REPORT CHECK STARTED =====")
        
        if agent.paused:
            print("[Agent] ⏸️ Auto-report check skipped (agent paused)")
            return

        # Require some Q&A first (prevents firing too early)
        patient_messages = [t for t in agent.transcript if t.startswith("PATIENT:")]
        ai_messages = [t for t in agent.transcript if t.startswith("AI:")]
        
        print(f"[Agent] 📊 Stats: {len(patient_messages)} patient msgs, {len(ai_messages)} AI msgs, {len(agent.transcript)} total")
        print(f"[Agent] 📊 Last report time: {agent.last_report_ts} (current: {time.time()})")
        print(f"[Agent] 📊 Last summary count: {agent.last_summary_count}, Last diagnosis count: {agent.last_diagnosis_count}")
        
        if len(patient_messages) < 2 or len(ai_messages) < 1:
            print(f"[Agent] ⏸️ Auto-report check: Not enough Q&A yet (need 2+ patient, 1+ AI)")
            print(f"[Agent]    Current: {len(patient_messages)} patient, {len(ai_messages)} AI")
            return

        # Minimum transcript size before we start reporting
        current_count = len(agent.transcript)
        if current_count < 6:
            print(f"[Agent] ⏸️ Auto-report check: Transcript too short ({current_count} < 6)")
            return

        # Cooldown so we don't spam nurse / APIs
        now = time.time()
        time_since_last = now - agent.last_report_ts
        if time_since_last < 20:
            print(f"[Agent] ⏸️ Auto-report check: Cooldown active ({time_since_last:.1f}s < 20s)")
            return

        # Only send if there are meaningful new messages since last report
        last_any = min(agent.last_summary_count if agent.last_summary_count is not None else current_count, 
                      agent.last_diagnosis_count if agent.last_diagnosis_count is not None else current_count)
        new_messages = current_count - last_any
        if new_messages <= 2:
            print(f"[Agent] ⏸️ Auto-report check: Not enough new messages ({new_messages} <= 2)")
            print(f"[Agent]    Last report was at count {last_any}, current is {current_count}")
            return

        agent.last_report_ts = now
        print("[Agent] ✅✅✅ AUTO-REPORT TRIGGER REACHED ✅✅✅")
        print(f"[Agent]   Transcript: {current_count} messages, {len(patient_messages)} from patient")
        print(f"[Agent]   New messages since last report: {new_messages}")
        print(f"[Agent]   Calling send_summary() and send_diagnosis()...")
        
        try:
            await asyncio.gather(
                send_summary("auto"),
                send_diagnosis("auto"),
            )
            print("[Agent] ✅✅✅ AUTO-REPORT COMPLETE ✅✅✅")
        except Exception as e:
            print(f"[Agent] ❌❌❌ AUTO-REPORT ERROR: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")

    # Handle data messages from the nurse
    async def process_data(data: rtc.DataPacket):
        """Async helper to process incoming data messages."""
        try:
            msg_text = data.data.decode("utf-8")
            print(f"[Agent] 📨📨📨 RECEIVED DATA MESSAGE FROM NURSE 📨📨📨")
            print(f"[Agent] 📨 Raw message: {msg_text}")
            msg = json.loads(msg_text)
            print(f"[Agent] 📨 Parsed - type: '{msg.get('type')}', role: '{msg.get('role')}'")

            if msg.get("type") == "ai_control" and msg.get("role") == "nurse":
                was_paused = agent.paused
                agent.paused = msg.get("paused", False)
                print(f"[Agent] Nurse control – paused: {agent.paused}")
                
                if agent.paused and not was_paused:
                    # Nurse just took over - stop AI speaking
                    session.interrupt()
                    agent.takeover_transcript_start = len(agent.transcript)
                    print("[Agent] Nurse took over - AI will listen silently")
                    
                elif not agent.paused and was_paused:
                    # Nurse returning control to AI - generate diagnosis from conversation
                    print("[Agent] Nurse returning control - generating diagnosis from conversation")
                    # Check if there was meaningful conversation during takeover
                    if len(agent.transcript) > agent.takeover_transcript_start:
                        await send_diagnosis("nurse_return")

            if msg.get("type") == "nurse_speaking" and msg.get("role") == "nurse":
                agent.nurse_speaking = msg.get("nurse_speaking", False)
                print(f"[Agent] Nurse speaking (auto-silence): {agent.nurse_speaking}")
                if agent.nurse_speaking:
                    session.interrupt()

            if msg.get("type") == "nurse_speech" and msg.get("role") == "nurse":
                # Receive nurse speech transcript (for when nurse is talking to patient)
                nurse_text = msg.get("text", "")
                if nurse_text and agent.paused:
                    agent.transcript.append(f"NURSE: {nurse_text}")
                    print(f"[Agent] Nurse: {nurse_text}")

            if msg.get("type") == "request_diagnosis" and msg.get("role") == "nurse":
                print("[Agent] Manual diagnosis request from nurse")
                await send_diagnosis("manual_request")

            if msg.get("type") == "request_summary" and msg.get("role") == "nurse":
                print("[Agent] Manual summary request from nurse")
                await send_summary("manual_request")

            if msg.get("type") == "request_reports" and msg.get("role") == "nurse":
                print("[Agent] 🔔 Manual request: summary + diagnosis")
                print(f"[Agent] Current transcript length: {len(agent.transcript)}")
                print(f"[Agent] Transcript: {agent.transcript}")
                await asyncio.gather(
                    send_summary("manual_request"),
                    send_diagnosis("manual_request"),
                )
            
            # TEST: Force trigger auto-reports (for debugging)
            if msg.get("type") == "test_reports" and msg.get("role") == "nurse":
                print("[Agent] 🧪 TEST: Forcing auto-report trigger")
                agent.last_report_ts = 0  # Reset cooldown
                await check_auto_reports()

            if msg.get("type") == "end_call" and msg.get("role") == "nurse":
                print("[Agent] 🔴🔴🔴 END CALL REQUESTED 🔴🔴🔴")
                print(f"[Agent] 📊 Current transcript length: {len(agent.transcript)}")
                print(f"[Agent] 📊 Transcript content:")
                for i, line in enumerate(agent.transcript, 1):
                    print(f"[Agent]   {i}. {line}")
                
                # Always generate reports on end_call, even if transcript is short
                if len(agent.transcript) > 0:
                    print("[Agent] 🔄 Generating final summary and diagnosis from transcript...")
                    summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)
                    diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)
                    
                    summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)
                    
                    print(f"[Agent] 📊 Summary generated: {summary is not None}")
                    print(f"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}")
                    
                    if ctx.room.local_participant:
                        if summary:
                            payload = json.dumps({
                                "type": "ai_summary",
                                "summary": summary,
                                "reason": "final",
                                "is_partial": False,
                            }).encode("utf-8")
                            print(f"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes)...")
                            await ctx.room.local_participant.publish_data(
                                payload,
                                topic="lk-chat",
                                reliable=True
                            )
                            print("[Agent] ✅✅✅ Published final ai_summary to room (topic: lk-chat) ✅✅✅")
                            print(f"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}")
                        else:
                            print("[Agent] ⚠️ Summary generation returned None - skipping")
                        
                        if final_diagnosis:
                            payload = json.dumps({
                                "type": "differential_diagnosis",
                                "diagnosis": final_diagnosis,
                                "is_final": True
                            }).encode("utf-8")
                            print(f"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes)...")
                            await ctx.room.local_participant.publish_data(
                                payload,
                                topic="lk-chat",
                                reliable=True
                            )
                            print("[Agent] ✅✅✅ Published final differential_diagnosis to room (topic: lk-chat) ✅✅✅")
                            dx_list = final_diagnosis.get('differential_diagnosis', [])
                            print(f"[Agent] Diagnosis contains {len(dx_list)} conditions")
                        else:
                            print("[Agent] ⚠️ Diagnosis generation returned None - skipping")
                    else:
                        print("[Agent] ⚠️ No local participant - cannot publish reports")
                else:
                    print("[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate summary/diagnosis")
                    print("[Agent] ⚠️ No conversation was captured during the call")
                    print("[Agent] ⚠️ This usually means:")
                    print("[Agent]   1. Patient didn't speak, OR")
                    print("[Agent]   2. Speech wasn't detected/transcribed, OR")
                    print("[Agent]   3. Audio wasn't reaching the agent")
                        
        except Exception as e:
            print(f"[Agent] Data message error: {e}")

    @ctx.room.on("data_received")
    def handle_data(data: rtc.DataPacket):
        """Sync callback that spawns an async task."""
        asyncio.create_task(process_data(data))

    # Use OpenAI Realtime API for speech-to-speech
    # Reference: https://platform.openai.com/docs/guides/realtime
    # Instructions are set on the Agent class, not on RealtimeModel
    if not OPENAI_API_KEY:
        print("[Agent] ERROR: OPENAI_API_KEY not set. Cannot create RealtimeModel.")
        print("[Agent] Please set OPENAI_API_KEY in your .env.local file")
        return
    
    try:
        # Create RealtimeModel according to OpenAI Realtime API docs
        # Model options: "gpt-4o-realtime-preview" or "gpt-4o-realtime" (when available)
        # Voice options: alloy, echo, fable, onyx, nova, shimmer
        # Temperature: 0.0-2.0 (default: 1.0)
        # IMPORTANT: OpenAI Realtime API requires input_audio_transcription for transcription
        # Unlike regular STT models, Realtime Model needs explicit transcription configuration
        # Reference: https://platform.openai.com/docs/guides/realtime#input-audio-transcription
        # The input_audio_transcription parameter should NOT create a separate agent participant
        # It's just a configuration parameter for the transcription model to use
        print("[Agent] 📝 Creating RealtimeModel with transcription enabled")
        print("[Agent] 📝 OpenAI Realtime API requires input_audio_transcription parameter for transcription")
        
        realtime_model = None
        transcription_configured = False
        
        # CRITICAL: Do NOT use input_audio_transcription parameter
        # It causes LiveKit's plugin to create a second agent participant (bug)
        # According to LiveKit docs, transcription should work automatically with AgentSession
        # Let's test if transcription works without this parameter
        print("[Agent] ⚠️ NOT using input_audio_transcription parameter")
        print("[Agent] ⚠️ Reason: It causes LiveKit plugin to create a second agent participant (bug)")
        print("[Agent] ⚠️ Testing if transcription works automatically with AgentSession")
        
        try:
            # Use LiveKit's OpenAI plugin for RealtimeModel (speech-to-speech)
            # But we'll use direct OpenAI Whisper API for transcription (not LiveKit plugin)
            realtime_model = livekit_openai.realtime.RealtimeModel(
                model="gpt-4o-realtime-preview",
                voice="shimmer",
                temperature=0.7
            )
            transcription_configured = False
            print("[Agent] ✓ OpenAI RealtimeModel created WITHOUT input_audio_transcription")
            print("[Agent]   Using direct OpenAI Whisper API for transcription (not LiveKit plugin)")
        except Exception as e2:
            print(f"[Agent] ✗ ERROR creating RealtimeModel: {e2}")
            raise
        
        if not realtime_model:
            raise Exception("Failed to create RealtimeModel")
        
        print("[Agent] ✓ OpenAI RealtimeModel created successfully")
        
        if not realtime_model:
            raise Exception("Failed to create RealtimeModel with any configuration")
        
        print(f"[Agent]   Main Model: gpt-4o-realtime-preview (for conversation)")
        print(f"[Agent]   Voice: shimmer")
        print(f"[Agent]   Temperature: 0.7")
        print(f"[Agent]   Transcription: ✅ Using direct OpenAI Whisper API (not LiveKit plugin)")
        print(f"[Agent]   ⚠️ This avoids the double agent participant bug")
        print(f"[Agent]   Agent instructions: {len(agent.instructions)} chars")
    except TypeError as e:
        # If parameters are not supported, try with minimal config
        print(f"[Agent] WARNING: Some parameters not supported, trying minimal config: {e}")
        try:
            # Create with minimal config - transcription is enabled by default in AgentSession
            realtime_model = livekit_openai.realtime.RealtimeModel(
                model="gpt-4o-realtime-preview"
            )
            print("[Agent] ✓ OpenAI RealtimeModel created with minimal config")
            print("[Agent] 📝 Transcription is enabled by default in AgentSession (per LiveKit docs)")
        except Exception as e2:
            print(f"[Agent] ✗ ERROR creating RealtimeModel: {e2}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            return
    except Exception as e:
        print(f"[Agent] ✗ ERROR creating RealtimeModel: {e}")
        print("[Agent] Check your OPENAI_API_KEY and ensure it's valid")
        print("[Agent] Verify you have access to gpt-4o-realtime-preview model")
        import traceback
        print(f"[Agent] Traceback: {traceback.format_exc()}")
        return

    # Configure VAD (Voice Activity Detection)
    # Note: OpenAI Realtime API uses semantic VAD internally, but we use Silero VAD
    # for initial detection before audio reaches OpenAI. This provides faster response.
    # Reference: https://platform.openai.com/docs/guides/realtime#turn-detection
    vad = silero.VAD.load(
        min_speech_duration=0.15,  # Minimum 150ms of speech to trigger (more sensitive)
        min_silence_duration=0.3,  # Wait 300ms of silence before considering speech ended (faster response)
        activation_threshold=0.4,  # Lower threshold = more sensitive to speech (more sensitive)
    )
    print("[Agent] ✓ VAD configured with sensitive settings for better speech detection")
    print("[Agent]   Using Silero VAD for initial detection (OpenAI handles semantic VAD)")
    
    session = AgentSession(
        llm=realtime_model,
        vad=vad,
    )
    
    print("[Agent] 📋 AgentSession created with:")
    print(f"[Agent]   - LLM: OpenAI RealtimeModel (gpt-4o-realtime-preview)")
    print(f"[Agent]   - VAD: Silero (min_speech=0.15s, min_silence=0.3s, threshold=0.4)")
    print("[Agent] 📋 Session event handlers will be registered next...")

    # Helper function to send transcript to nurse in real-time
    async def send_transcript_to_nurse(speaker: str, text: str):
        """Send transcript message to nurse via data channel."""
        if not ctx.room.local_participant:
            return
        
        try:
            payload = json.dumps({
                "type": "transcript",
                "speaker": speaker,
                "text": text,
                "timestamp": time.time()
            }).encode("utf-8")
            
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=True,
                topic="lk-chat"
            )
            print(f"[Agent] 📤 Sent transcript to nurse: {speaker}: {text[:50]}...")
        except Exception as e:
            print(f"[Agent] ❌ Error sending transcript: {e}")

    # OpenAI Whisper transcription function
    async def transcribe_audio_with_whisper(audio_data: bytes, sample_rate: int = 16000) -> Optional[str]:
        """Transcribe audio using OpenAI Whisper API."""
        if not openai_client:
            print("[Agent] ⚠️ OpenAI client not available for Whisper transcription")
            return None
        
        try:
            # Create a WAV file in memory
            wav_buffer = io.BytesIO()
            with wave.open(wav_buffer, 'wb') as wav_file:
                wav_file.setnchannels(1)  # Mono
                wav_file.setsampwidth(2)  # 16-bit
                wav_file.setframerate(sample_rate)
                wav_file.writeframes(audio_data)
            
            wav_buffer.seek(0)
            
            # Transcribe using Whisper API
            print("[Agent] 🎤 Sending audio to OpenAI Whisper API for transcription...")
            transcript = await openai_client.audio.transcriptions.create(
                model="whisper-1",
                file=("audio.wav", wav_buffer.read(), "audio/wav"),
                language="en"
            )
            
            text = transcript.text.strip()
            if text:
                print(f"[Agent] ✅ Whisper transcription: '{text}'")
                return text
            else:
                print("[Agent] ⚠️ Whisper returned empty transcription")
                return None
                
        except Exception as e:
            print(f"[Agent] ❌ Error transcribing with Whisper: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            return None

    # Audio buffer for patient speech (real-time transcription)
    patient_audio_buffer: list[bytes] = []
    patient_speaking = False
    last_speech_time = 0.0
    last_transcription_time = 0.0
    realtime_transcription_task: Optional[asyncio.Task] = None
    final_transcription_task: Optional[asyncio.Task] = None
    accumulated_text = ""  # Track accumulated transcription text

    async def send_partial_transcript(text: str):
        """Send partial/streaming transcript to nurse."""
        if not ctx.room.local_participant:
            return
        
        try:
            payload = json.dumps({
                "type": "transcript_stream",
                "speaker": "Patient",
                "text": text,
                "is_partial": True,
                "timestamp": time.time()
            }).encode("utf-8")
            
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=False,  # Use unreliable for faster streaming updates
                topic="lk-chat"
            )
            print(f"[Agent] 📤 Sent partial transcript: {text[:50]}...")
        except Exception as e:
            print(f"[Agent] ❌ Error sending partial transcript: {e}")

    async def process_realtime_transcription():
        """Process audio chunks in real-time while patient is speaking."""
        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, last_transcription_time, accumulated_text
        
        transcription_interval = 1.0  # Transcribe every 1 second while speaking
        
        while patient_speaking:
            # Wait for interval or until speech stops
            await asyncio.sleep(0.5)  # Check every 0.5 seconds
            
            # Check if patient is still speaking
            if not patient_speaking:
                break
            
            # Check if enough time has passed since last transcription
            time_since_last = time.time() - last_transcription_time
            if time_since_last < transcription_interval:
                continue
            
            if not patient_audio_buffer:
                continue
            
            # Get audio since last transcription
            current_buffer = b''.join(patient_audio_buffer)
            if len(current_buffer) < 8000:  # Less than 0.5 seconds at 16kHz
                continue
            
            # Transcribe current chunk
            try:
                text = await transcribe_audio_with_whisper(current_buffer, sample_rate=16000)
                if text:
                    print(f"[Agent] 🎤 Real-time transcription chunk: '{text}'")
                    
                    # Update accumulated text
                    if accumulated_text:
                        accumulated_text += " " + text
                    else:
                        accumulated_text = text
                    
                    # Send partial transcript to nurse
                    await send_partial_transcript(accumulated_text)
                    
                    # Clear buffer for next chunk (keep some overlap for context)
                    # Keep last 0.2 seconds for context
                    overlap_bytes = int(16000 * 2 * 0.2)  # 0.2 seconds at 16kHz, 16-bit
                    if len(current_buffer) > overlap_bytes:
                        patient_audio_buffer = [current_buffer[-overlap_bytes:]]
                    else:
                        patient_audio_buffer = [current_buffer]
                    
                    last_transcription_time = time.time()
            except Exception as e:
                print(f"[Agent] ⚠️ Error in real-time transcription: {e}")
        
        # Final transcription when speech ends
        if patient_audio_buffer:
            final_buffer = b''.join(patient_audio_buffer)
            if len(final_buffer) >= 1600:  # At least 0.1 seconds
                try:
                    final_text = await transcribe_audio_with_whisper(final_buffer, sample_rate=16000)
                    if final_text:
                        # Combine with accumulated text
                        if accumulated_text and not accumulated_text.endswith(final_text):
                            # Only add if it's new content
                            if final_text not in accumulated_text:
                                final_full_text = accumulated_text + " " + final_text
                            else:
                                final_full_text = accumulated_text
                        else:
                            final_full_text = final_text if not accumulated_text else accumulated_text
                        
                        print("[Agent] 🔊🔊🔊 PATIENT SPEECH COMMITTED (via Whisper) 🔊🔊🔊")
                        print(f"[Agent] 🔊 Final transcribed text: '{final_full_text}'")
                        print("[Agent] ✅✅✅ TRANSCRIPTION IS WORKING! ✅✅✅")
                        
                        # Unsubscribe from agent audio
                        asyncio.create_task(unsubscribe_from_agent_audio_tracks())
                        
                        # Send final transcript
                        agent.transcript.append(f"PATIENT: {final_full_text}")
                        asyncio.create_task(send_transcript_to_nurse("Patient", final_full_text))
                        
                        if not agent.paused:
                            asyncio.create_task(check_auto_reports())
                        
                        # Reset accumulated text
                        accumulated_text = ""
                except Exception as e:
                    print(f"[Agent] ⚠️ Error in final transcription: {e}")
        
        patient_audio_buffer.clear()
        accumulated_text = ""

    # Track patient speech - USING WHISPER API INSTEAD OF LIVEEKIT PLUGIN
    # We'll use user_speech_committed as fallback, but primary transcription is via Whisper
    @session.on("user_speech_committed")
    def on_user_speech(text: str):
        # NOTE: This may not fire if LiveKit transcription is disabled
        # We're primarily using Whisper API for transcription
        if text and len(text.strip()) > 0:
            print("[Agent] 🔊 LiveKit transcription received (fallback): " + text[:50])
            # Still process it, but Whisper is primary
            agent.transcript.append(f"PATIENT: {text}")
            asyncio.create_task(send_transcript_to_nurse("Patient", text))
            if not agent.paused:
                asyncio.create_task(check_auto_reports())
        else:
            print("[Agent] ⚠️ user_speech_committed fired but text is empty - using Whisper instead")
    
    print("[Agent] ✅ Event handler 'user_speech_committed' registered")
    print("[Agent] ⚠️ IMPORTANT: If patient speaks but you don't see '🔊 PATIENT SPEECH COMMITTED',")
    print("[Agent]    it means transcription is not working even though audio is reaching the session")
    print("[Agent]    Check the following:")
    print("[Agent]    1. Are you seeing '🎵 AUDIO DATA RECEIVED FROM PATIENT'? (audio is reaching)")
    print("[Agent]    2. Are you seeing '🎤 PATIENT STARTED SPEAKING'? (VAD detected speech)")
    print("[Agent]    3. Are you seeing '🎤 PATIENT STOPPED SPEAKING'? (speech ended)")
    print("[Agent]    4. If 1-3 are YES but no '🔊 PATIENT SPEECH COMMITTED', transcription is disabled")
    print("[Agent]    The LiveKit OpenAI plugin should enable transcription automatically")
    
    # Track when user starts speaking (for debugging)
    @session.on("user_started_speaking")
    def on_user_started_speaking():
        nonlocal patient_speaking, patient_audio_buffer, last_speech_time, last_transcription_time, accumulated_text, realtime_transcription_task
        print("[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING 🎤🎤🎤")
        print("[Agent] 🎤 Starting real-time transcription...")
        patient_speaking = True
        patient_audio_buffer.clear()  # Clear previous buffer
        accumulated_text = ""  # Reset accumulated text
        last_speech_time = time.time()
        last_transcription_time = time.time()
        
        # Start real-time transcription task
        if realtime_transcription_task is None or realtime_transcription_task.done():
            realtime_transcription_task = asyncio.create_task(process_realtime_transcription())
    
    # Track when user stops speaking
    @session.on("user_stopped_speaking")
    def on_user_stopped_speaking():
        nonlocal patient_speaking, last_speech_time
        print("[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING 🎤🎤🎤")
        print("[Agent] 🎤 Finalizing real-time transcription...")
        last_speech_time = time.time()
        # Real-time transcription task will handle final transcription
    
    # Track when audio is received (even before speech is detected)
    # THIS IS THE FIRST EVENT THAT SHOULD FIRE WHEN PATIENT SPEAKS
    @session.on("user_audio_received")
    def on_user_audio_received():
        print("[Agent] 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT 🎵🎵🎵")
        print("[Agent] 🎵 This confirms audio is reaching the session!")
        print("[Agent] 🎵 VAD is processing audio to detect speech...")
        print("[Agent] 🎵 Audio will be transcribed using OpenAI Whisper API...")
        
        # DEBUG: Check if transcription is configured
        try:
            if hasattr(session, 'llm'):
                llm = session.llm
                print(f"[Agent] 🔍 DEBUG: Session LLM type: {type(llm)}")
                print(f"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}")
                
                # Check for transcription config
                if hasattr(llm, 'input_audio_transcription'):
                    print(f"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}")
                elif hasattr(llm, 'inputAudioTranscription'):
                    print(f"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}")
                elif hasattr(llm, '_config'):
                    config = getattr(llm, '_config', {})
                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')
                    if trans_config:
                        print(f"[Agent] ✅ Found transcription in _config: {trans_config}")
                    else:
                        print("[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!")
                        print(f"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}")
                else:
                    print("[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!")
                    print("[Agent] ⚠️ This may mean transcription is not enabled!")
            else:
                print("[Agent] ⚠️ Session has no LLM attribute!")
        except Exception as e:
            print(f"[Agent] ⚠️ Could not check transcription config: {e}")
        
        if agent.paused:
            print("[Agent] ⚠️ Agent is paused - ignoring audio")
        else:
            print("[Agent] ✓ Agent is active - will process audio and detect speech")
            print("[Agent] ✓ Transcription should appear via user_speech_committed event")
            print("[Agent] ⚠️ If you don't see '🔊 PATIENT SPEECH COMMITTED' after this, transcription is not working")
    
    print("[Agent] ✅ Event handler 'user_audio_received' registered")
    print("[Agent] ⚠️ If patient speaks but you don't see '🎵 AUDIO DATA RECEIVED',")
    print("[Agent]    it means RoomInputOptions isn't working or patient audio isn't reaching session")

    # Track AI speech
    @session.on("agent_speech_committed")
    def on_agent_speech(text: str):
        agent.transcript.append(f"AI: {text}")
        
        # Send AI transcript to nurse in real-time
        asyncio.create_task(send_transcript_to_nurse("AI", text))
        
        print(f"[Agent] ✅✅✅ AI SPEECH COMMITTED: '{text}' ✅✅✅")
        print(f"[Agent] 🔊 This response should be audible to the patient")
        print("[Agent] 🔍🔍🔍 POST-SPEECH-COMMITTED AUDIO TRACK AUDIT 🔍🔍🔍")
        
        # CRITICAL: Immediately unsubscribe from own audio after speaking to prevent echo
        # This prevents echo during and after conversation
        # Unsubscribe multiple times to catch any late subscriptions
        for _ in range(3):
            asyncio.create_task(unsubscribe_from_agent_audio_tracks())
        
        if not agent.paused:
            # After AI responds, we might now have enough Q&A to send nurse reports
            asyncio.create_task(check_auto_reports())
    
    # Track streaming transcription from OpenAI Realtime API
    # OpenAI Realtime API provides streaming transcription events
    # We'll also listen for any streaming text events if available
    try:
        # Check if the session has streaming transcription events
        # The OpenAI Realtime plugin may expose additional events for streaming
        @session.on("user_speech_started")
        def on_user_speech_started():
            """Called when user starts speaking - prepare for streaming transcription."""
            print("[Agent] 🎤 User speech started - preparing for transcription...")
        
        # If OpenAI Realtime API provides streaming transcript deltas, we can capture them here
        # Note: The exact event names depend on the LiveKit OpenAI plugin implementation
        # For now, we rely on user_speech_committed which gives us the full transcription
        # but we send it immediately to the nurse for real-time display
    except AttributeError:
        # Some events may not be available in all plugin versions
        print("[Agent] Note: Some streaming events may not be available in this plugin version")
    
    # Track when AI starts speaking
    @session.on("agent_started_speaking")
    def on_agent_started_speaking():
        print("[Agent] 🗣️🗣️🗣️ AI STARTED SPEAKING 🗣️🗣️🗣️")
        print("[Agent] 🔍🔍🔍 PRE-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍")
        # CRITICAL: Immediately unsubscribe from own audio when agent starts speaking
        # This prevents echo during conversation - unsubscribe multiple times to catch late subscriptions
        for _ in range(3):
            asyncio.create_task(unsubscribe_from_agent_audio_tracks())
        if agent.paused or agent.nurse_speaking:
            print(f"[Agent] ⚠️ AI silenced (paused={agent.paused}, nurse_speaking={agent.nurse_speaking})")
            session.interrupt()
    
    # Track when AI stops speaking
    @session.on("agent_stopped_speaking")
    def on_agent_stopped_speaking():
        print("[Agent] 🗣️🗣️🗣️ AI STOPPED SPEAKING 🗣️🗣️🗣️")
        print("[Agent] 🔍🔍🔍 POST-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍")
        # CRITICAL: Also unsubscribe after speaking stops to catch any late subscriptions
        # Unsubscribe multiple times to be extra aggressive
        for _ in range(3):
            asyncio.create_task(unsubscribe_from_agent_audio_tracks())
    
    # Track any errors in the session
    @session.on("error")
    def on_session_error(error: Exception):
        error_str = str(error)
        print(f"[Agent] ✗ Session error: {error}")
        
        # Check if it's a recoverable OpenAI API error
        if "realtime_model_error" in error_str.lower() or "openai" in error_str.lower():
            if "recoverable" in error_str.lower() and "true" in error_str.lower():
                print("[Agent] ⚠️ OpenAI Realtime API error is recoverable - session should retry automatically")
                print("[Agent] Common causes:")
                print("[Agent]   1. Temporary OpenAI API server issues")
                print("[Agent]   2. Rate limiting")
                print("[Agent]   3. Network connectivity issues")
                print("[Agent] The session should automatically retry...")
            elif "server_error" in error_str.lower():
                print("[Agent] ⚠️ OpenAI Realtime API server error")
                print("[Agent] This is usually temporary - the session will retry")
                print("[Agent] If this persists, check:")
                print("[Agent]   1. OpenAI API status: https://status.openai.com")
                print("[Agent]   2. Your API key is valid and has quota")
                print("[Agent]   3. Network connectivity")
            else:
                print("[Agent] ⚠️ OpenAI Realtime API error - check your API key and quota")
                print("[Agent] Verify OPENAI_API_KEY is set correctly in .env.local")
        
        import traceback
        try:
            tb = traceback.format_exc()
            if tb and tb != "NoneType: None":
                print(f"[Agent] Traceback: {tb}")
        except:
            pass

    # Track if nurse has connected
    nurse_connected = asyncio.Event()
    
    # Periodic check task (declared early for cleanup access)
    periodic_check_task = None
    double_agent_check_task = None
    
    # Track when the problematic second agent is created
    second_agent_created_time = None
    
    # Monitor connection state for persistence
    @ctx.room.on("connection_state_changed")
    def on_connection_state_changed(state):
        print(f"[Agent] 🔌 Connection state changed: {state}")
        # Fix: Use correct enum value - check what values are available
        try:
            if hasattr(rtc.ConnectionState, 'DISCONNECTED'):
                if state == rtc.ConnectionState.DISCONNECTED:
                    print("[Agent] ⚠️ Connection lost - agent will attempt to maintain session")
            elif str(state) == "DISCONNECTED" or state.value == 0:  # Fallback check
                print("[Agent] ⚠️ Connection lost - agent will attempt to maintain session")
        except Exception as e:
            print(f"[Agent] Note: Could not check connection state: {e}")
        
        try:
            if hasattr(rtc.ConnectionState, 'CONNECTED'):
                if state == rtc.ConnectionState.CONNECTED:
                    print("[Agent] ✅ Connection established/restored")
            elif str(state) == "CONNECTED" or (hasattr(state, 'value') and state.value == 1):
                print("[Agent] ✅ Connection established/restored")
        except Exception:
            pass
    
    # CRITICAL: Check for double agents when new participants connect
    @ctx.room.on("participant_connected")
    def on_participant_connected_check_agent(participant):
        """Check if a newly connected participant is another agent."""
        nonlocal second_agent_created_time
        
        if not participant or not participant.identity:
            return
        
        local_participant = getattr(ctx.room, "local_participant", None)
        my_identity = local_participant.identity if local_participant else None
        
        # Skip if it's our own identity
        if my_identity and participant.identity == my_identity:
            return
        
        # Check if it's an agent (but not a transcription-only service)
        identity_lower = participant.identity.lower()
        if "agent" in identity_lower and "transcribe" not in identity_lower:
            # Check if it has audio tracks - if it has 0 tracks, it might be a transcription service
            audio_tracks = {
                k: v for k, v in participant.track_publications.items() 
                if v.kind == rtc.TrackKind.KIND_AUDIO
            }
            if len(audio_tracks) > 0:
                # This is a speaking agent with audio tracks - EXIT!
                print(f"[Agent] ❌❌❌ DOUBLE AGENT DETECTED! ❌❌❌")
                print(f"[Agent] Another speaking agent joined: {participant.identity}")
                print(f"[Agent] Agent has {len(audio_tracks)} audio track(s) - this will cause double voice!")
                print(f"[Agent] My identity: {my_identity}")
                print("[Agent] Exiting to prevent double agent/voice issue.")
                # Gracefully exit by raising SystemExit (allows cleanup)
                raise SystemExit("Double agent detected - exiting to prevent double voice")
            else:
                # Agent with 0 audio tracks - this is the problematic second agent
                second_agent_created_time = time.time()
                print(f"[Agent] ⚠️⚠️⚠️ PROBLEM: Agent participant with 0 audio tracks detected! ⚠️⚠️⚠️")
                print(f"[Agent] ⚠️ Identity: {participant.identity}")
                print(f"[Agent] ⚠️ My identity: {my_identity}")
                print(f"[Agent] ⚠️ This should NOT exist - input_audio_transcription should NOT create a separate agent")
                print(f"[Agent] ⚠️ This is likely a bug in LiveKit's OpenAI plugin")
                print(f"[Agent] ⚠️ All tracks: {list(participant.track_publications.keys())}")
                print(f"[Agent] ⚠️ Metadata: {getattr(participant, 'metadata', 'N/A')}")
                print(f"[Agent] ⚠️ Timestamp: {second_agent_created_time}")
                print(f"[Agent] ⚠️ Monitoring... will exit if transcription doesn't work after 1 minute")
    
    # Periodic double agent check (runs every 5 seconds)
    async def periodic_double_agent_check():
        """Periodically check for double agents."""
        check_count = 0
        while True:
            try:
                await asyncio.sleep(5)  # Check every 5 seconds
                check_count += 1
                
                local_participant = getattr(ctx.room, "local_participant", None)
                my_identity = local_participant.identity if local_participant else None
                
                if not my_identity:
                    continue
                
                # Count all agent participants
                other_agents = []
                for participant in ctx.room.remote_participants.values():
                    if not participant or not participant.identity:
                        continue
                    
                    # Skip if it's our own identity
                    if participant.identity == my_identity:
                        continue
                    
                    # Check if it's an agent
                    identity_lower = participant.identity.lower()
                    if "agent" in identity_lower and "transcribe" not in identity_lower:
                        audio_tracks = {
                            k: v for k, v in participant.track_publications.items() 
                            if v.kind == rtc.TrackKind.KIND_AUDIO
                        }
                        other_agents.append((participant.identity, len(audio_tracks)))
                
                # If we find ANY other agent, it's a problem
                # Even agents with 0 tracks shouldn't exist - they might be transcription services
                # that are incorrectly being created as separate participants
                if len(other_agents) > 0:
                    if check_count % 6 == 0:  # Log every 30 seconds (6 * 5s)
                        print(f"[Agent] ⚠️ PERIODIC CHECK #{check_count}: Found {len(other_agents)} other agent(s): {other_agents}")
                    
                    # If any agent has audio tracks, EXIT immediately
                    for agent_identity, audio_count in other_agents:
                        if audio_count > 0:
                            print(f"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT DETECTED! ❌❌❌")
                            print(f"[Agent] Found speaking agent: {agent_identity} with {audio_count} audio track(s)")
                            print(f"[Agent] My identity: {my_identity}")
                            print("[Agent] Exiting to prevent double agent/voice issue.")
                            import sys
                            sys.exit(0)
                    
                    # If we have agents with 0 tracks AND transcription isn't working, exit
                    # This suggests the transcription service is being created incorrectly
                    # Check if 1 minute has passed since second agent was created or since startup
                    if len(other_agents) > 0:
                        # Calculate time - use check_count as fallback if timestamp not available
                        time_elapsed = check_count * 5  # 5 seconds per check
                        if second_agent_created_time:
                            time_elapsed = time.time() - second_agent_created_time
                        
                        if time_elapsed > 60:  # After 1 minute
                            if len(agent.transcript) == 0:
                                print(f"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT + NO TRANSCRIPTION! ❌❌❌")
                                print(f"[Agent] Found {len(other_agents)} agent(s) with 0 audio tracks: {other_agents}")
                                print(f"[Agent] Transcription is NOT working (0 messages in transcript after {time_elapsed:.1f}s)")
                                print(f"[Agent] This suggests transcription service is incorrectly created as separate agent")
                                print(f"[Agent] My identity: {my_identity}")
                                print("[Agent] Exiting to prevent issues.")
                                # Gracefully exit by cancelling the main task
                                # This allows cleanup to run properly
                                raise SystemExit("Double agent detected - transcription not working")
            except asyncio.CancelledError:
                print("[Agent] Periodic double agent check cancelled")
                break
            except Exception as e:
                print(f"[Agent] Error in periodic double agent check: {e}")
                import traceback
                print(f"[Agent] Traceback: {traceback.format_exc()}")
    
    # Start periodic double agent check
    double_agent_check_task = asyncio.create_task(periodic_double_agent_check())
    print("[Agent] ✓ Started periodic double agent check (every 5 seconds)")
    
    # Also check immediately for any existing agents
    print("[Agent] 🔍 Checking for existing agents on startup...")
    local_participant = getattr(ctx.room, "local_participant", None)
    my_identity = local_participant.identity if local_participant else None
    other_agents_found = []
    if my_identity:
        for participant in ctx.room.remote_participants.values():
            if not participant or not participant.identity:
                continue
            if participant.identity == my_identity:
                continue
            identity_lower = participant.identity.lower()
            if "agent" in identity_lower and "transcribe" not in identity_lower:
                audio_tracks = {
                    k: v for k, v in participant.track_publications.items() 
                    if v.kind == rtc.TrackKind.KIND_AUDIO
                }
                other_agents_found.append((participant.identity, len(audio_tracks)))
                if len(audio_tracks) > 0:
                    print(f"[Agent] ❌❌❌ STARTUP CHECK: DOUBLE AGENT FOUND! ❌❌❌")
                    print(f"[Agent] Found speaking agent: {participant.identity} with {len(audio_tracks)} audio track(s)")
                    print("[Agent] Exiting to prevent double agent/voice issue.")
                    import sys
                    sys.exit(0)
        
        if len(other_agents_found) > 0:
            print(f"[Agent] ⚠️⚠️⚠️ STARTUP WARNING: Found {len(other_agents_found)} agent(s) with 0 audio tracks: {other_agents_found}")
            print(f"[Agent] ⚠️ These might be transcription services incorrectly created as separate participants")
            print(f"[Agent] ⚠️ If transcription doesn't work, this is likely the cause")
            print(f"[Agent] ⚠️ Monitoring... will exit if transcription doesn't start working after 1 minute")
    
    # Disconnect agent when nurse leaves (but wait to allow reconnection)
    @ctx.room.on("participant_disconnected")
    def on_participant_disconnected(participant):
        if participant.identity and participant.identity.startswith("nurse"):
            print(f"[Agent] Nurse disconnected: {participant.identity}")
            print("[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...")
            # Wait before disconnecting to allow for reconnection
            asyncio.create_task(handle_nurse_disconnect_with_delay())
    
    async def handle_nurse_disconnect_with_delay():
        """Wait before disconnecting to allow for reconnection."""
        print("[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...")
        await asyncio.sleep(30)
        
        # Check if nurse reconnected
        nurse_still_gone = True
        for participant in ctx.room.remote_participants.values():
            if participant.identity and participant.identity.startswith("nurse"):
                print(f"[Agent] ✅ Nurse reconnected: {participant.identity}")
                nurse_still_gone = False
                return
        
        if nurse_still_gone:
            print("[Agent] 🔴🔴🔴 NURSE DID NOT RECONNECT - DISCONNECTING 🔴🔴🔴")
            await handle_nurse_disconnect()
    
    async def handle_nurse_disconnect():
        """Handle nurse disconnection - generate final reports and disconnect."""
        print("[Agent] 🔴🔴🔴 NURSE DISCONNECTED 🔴🔴🔴")
        print(f"[Agent] 📊 Current transcript length: {len(agent.transcript)}")
        try:
            # Generate final summary and diagnosis if there's transcript
            if len(agent.transcript) > 0:
                print("[Agent] 🔄 Generating final summary and diagnosis before disconnect...")
                if len(agent.transcript) > 0:
                    print(f"[Agent] 📊 Transcript content:")
                    for i, line in enumerate(agent.transcript[-10:], 1):  # Show last 10 lines
                        print(f"[Agent]   {i}. {line}")
                
                summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)
                diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)
                
                summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)
                
                print(f"[Agent] 📊 Summary generated: {summary is not None}")
                print(f"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}")
                
                if not ctx.room.local_participant:
                    print("[Agent] ⚠️ No local participant - cannot publish")
                    return
                
                if summary:
                    payload = json.dumps({"type": "ai_summary", "summary": summary}).encode("utf-8")
                    print(f"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes) to topic 'lk-chat'...")
                    try:
                        await ctx.room.local_participant.publish_data(
                            payload,
                            topic="lk-chat",
                            reliable=True
                        )
                        print("[Agent] ✅✅✅ SUCCESS: Published final ai_summary (topic: lk-chat) ✅✅✅")
                    except Exception as e:
                        print(f"[Agent] ❌ ERROR publishing summary: {e}")
                else:
                    print("[Agent] ⚠️ Summary generation returned None")
                
                if final_diagnosis:
                    payload = json.dumps({
                        "type": "differential_diagnosis",
                        "diagnosis": final_diagnosis,
                        "is_final": True
                    }).encode("utf-8")
                    print(f"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes) to topic 'lk-chat'...")
                    try:
                        await ctx.room.local_participant.publish_data(
                            payload,
                            topic="lk-chat",
                            reliable=True
                        )
                        print("[Agent] ✅✅✅ SUCCESS: Published final differential_diagnosis (topic: lk-chat) ✅✅✅")
                    except Exception as e:
                        print(f"[Agent] ❌ ERROR publishing diagnosis: {e}")
                else:
                    print("[Agent] ⚠️ Diagnosis generation returned None")
            else:
                print("[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate reports")
                print("[Agent] ⚠️ No conversation was captured during the call")
            
            # Small delay to ensure messages are sent
            await asyncio.sleep(1)
            
        except Exception as e:
            print(f"[Agent] Error during nurse disconnect handling: {e}")
        finally:
            # Cancel periodic check task
            if periodic_check_task and not periodic_check_task.done():
                periodic_check_task.cancel()
                try:
                    await periodic_check_task
                except asyncio.CancelledError:
                    pass
            # Cancel double agent check task
            if double_agent_check_task and not double_agent_check_task.done():
                double_agent_check_task.cancel()
                try:
                    await double_agent_check_task
                except asyncio.CancelledError:
                    pass
            # Disconnect the agent from the room
            print("[Agent] Disconnecting from room...")
            await ctx.room.disconnect()
    
    # Also track when nurse connects
    @ctx.room.on("participant_connected")
    def on_nurse_connected(participant):
        if participant.identity and participant.identity.startswith("nurse"):
            print(f"[Agent] Nurse connected: {participant.identity}")
            nurse_connected.set()

    # Wait for patient participant to join
    print(f"[Agent] Checking for existing participants...")
    print(f"[Agent] Remote participants: {[(p.identity, p.sid) for p in ctx.room.remote_participants.values()]}")
    
    patient_participant = None
    
    for p in ctx.room.remote_participants.values():
        print(f"[Agent] Checking participant: {p.identity} (starts with 'patient'? {p.identity and p.identity.startswith('patient')})")
        if p.identity and p.identity.startswith("patient"):
            patient_participant = p
            print(f"[Agent] ✓ Found patient already in room: {p.identity}")
            break
    
    if not patient_participant:
        print("[Agent] ⏳ No patient found - waiting for patient to join...")
        print("[Agent] Patient window should open automatically. If not, check browser console.")
        patient_joined = asyncio.Event()
        
        def on_participant_connected(participant):
            nonlocal patient_participant
            print(f"[Agent] Participant connected event: {participant.identity}")
            if participant.identity and participant.identity.startswith("patient"):
                patient_participant = participant
                print(f"[Agent] ✓ Patient joined: {participant.identity}")
                patient_joined.set()
            else:
                print(f"[Agent] Participant '{participant.identity}' is not a patient (doesn't start with 'patient')")
        
        ctx.room.on("participant_connected", on_participant_connected)
        
        try:
            print("[Agent] Waiting up to 300 seconds for patient to join...")
            await asyncio.wait_for(patient_joined.wait(), timeout=300)
            print("[Agent] ✓ Patient joined successfully!")
        except asyncio.CancelledError:
            # LiveKit will cancel the job when the room/call ends. Exit cleanly to avoid
            # "Task was destroyed but it is pending" warnings.
            print("[Agent] Job cancelled while waiting for patient (call likely ended). Exiting.")
            return
        except asyncio.TimeoutError:
            print("[Agent] ✗ TIMEOUT: Patient did not join within 300 seconds")
            print("[Agent] Troubleshooting:")
            print("[Agent]   1. Check if patient window opened automatically")
            print("[Agent]   2. Check browser console for connection errors")
            print("[Agent]   3. Verify patient token was generated correctly")
            return
        finally:
            # Best-effort cleanup of the handler
            try:
                ctx.room.off("participant_connected", on_participant_connected)
            except Exception:
                pass
    else:
        print(f"[Agent] ✓ Patient already in room: {patient_participant.identity}")

    # Explicitly subscribe ONLY to patient and nurse audio tracks (NOT agents)
    async def ensure_patient_audio_subscription():
        """Ensure we're subscribed to patient and nurse audio tracks, but NOT agent tracks."""
        if not patient_participant:
            return
        
        try:
            # Wait a bit for tracks to be published
            await asyncio.sleep(1)
            
            # Get all track publications
            all_tracks = patient_participant.track_publications
            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}
            
            print(f"[Agent] Checking patient audio tracks: {len(audio_tracks)} found")
            
            # Manually subscribe to patient audio tracks (since we're using NO_AUTO_SUBSCRIBE)
            for track_sid, track_pub in audio_tracks.items():
                if not track_pub.subscribed:
                    try:
                        if hasattr(track_pub, 'set_subscribed'):
                            result = track_pub.set_subscribed(True)
                            if result is not None:
                                try:
                                    await result
                                except TypeError:
                                    pass
                            print(f"[Agent] ✓ Manually subscribed to patient audio track {track_sid}")
                    except Exception as e:
                        print(f"[Agent] ⚠️ Could not subscribe to patient track {track_sid}: {e}")
                else:
                    print(f"[Agent] ✓ Track {track_sid} is already subscribed")
                
                # Check if track is muted
                if track_pub.muted:
                    print(f"[Agent] ⚠️ WARNING: Patient audio track {track_sid} is MUTED!")
                else:
                    print(f"[Agent] ✓ Patient audio track {track_sid} is NOT muted")
            
            # Also subscribe to nurse audio tracks (but NOT agents)
            for remote_participant in ctx.room.remote_participants.values():
                if not remote_participant or not remote_participant.identity:
                    continue
                
                # Only subscribe to nurse audio, NOT agents
                if remote_participant.identity.startswith("nurse-"):
                    nurse_audio_tracks = {
                        k: v for k, v in remote_participant.track_publications.items() 
                        if v.kind == rtc.TrackKind.KIND_AUDIO
                    }
                    for track_sid, track_pub in nurse_audio_tracks.items():
                        if not track_pub.subscribed:
                            try:
                                if hasattr(track_pub, 'set_subscribed'):
                                    result = track_pub.set_subscribed(True)
                                    if result is not None:
                                        try:
                                            await result
                                        except TypeError:
                                            pass
                                    print(f"[Agent] ✓ Manually subscribed to nurse audio track {track_sid}")
                            except Exception as e:
                                print(f"[Agent] ⚠️ Could not subscribe to nurse track {track_sid}: {e}")
        except Exception as e:
            print(f"[Agent] Error checking/subscribing to audio tracks: {e}")
    
    # Set up listener for when patient publishes tracks
    async def handle_track_published_async(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):
        """Handle when patient publishes a new track (async handler)."""
        if participant.identity != patient_participant.identity:
            return
        
        if publication.kind == rtc.TrackKind.KIND_AUDIO:
            print(f"[Agent] 🔊 Patient published audio track: {publication.sid}")
            # Note: Tracks are automatically subscribed when using RoomInputOptions
            # No need to manually subscribe - LiveKit handles this
            
            # Check if muted
            if publication.muted:
                print(f"[Agent] ⚠️ WARNING: New patient audio track is MUTED!")
            else:
                print(f"[Agent] ✓ New patient audio track is NOT muted")
                print(f"[Agent] ✓ Track will be automatically subscribed by RoomInputOptions")
    
    # Register track published handler (sync wrapper for async handler)
    def on_track_published(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):
        """Synchronous wrapper for track_published event."""
        # Log ALL track publications for debugging
        participant_identity = participant.identity if participant else 'None'
        is_agent = "agent" in participant_identity.lower() if participant_identity else False
        print(f"[Agent] 🔍🔍🔍 TRACK PUBLISHED EVENT 🔍🔍🔍")
        print(f"[Agent] 🔍 Track SID: {publication.sid}")
        print(f"[Agent] 🔍 Participant: {participant_identity}")
        print(f"[Agent] 🔍 Track kind: {publication.kind}")
        print(f"[Agent] 🔍 Is agent track: {is_agent}")
        if is_agent:
            print(f"[Agent] ⚠️⚠️⚠️ WARNING: Agent track published - will check for subscriptions!")
        asyncio.create_task(handle_track_published_async(publication, participant))
    
    ctx.room.on("track_published", on_track_published)
    print("[Agent] ✓ Registered track_published handler for patient audio")
    
    # CRITICAL: Prevent agent from subscribing to its own audio tracks (prevents echo/feedback)
    async def unsubscribe_from_agent_audio_tracks():
        """Aggressively unsubscribe from ALL agent audio tracks (own and other agents) to prevent echo."""
        if not local_participant:
            return
        
        try:
            unsubscribed_count = 0
            total_agent_tracks = 0
            subscribed_agent_tracks = 0
            
            print(f"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍")
            print(f"[Agent] 🔍 Local participant identity: {local_participant.identity}")
            print(f"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}")
            
            # CRITICAL: Unsubscribe from ALL agents' audio tracks (including other agents in the room)
            # This prevents echo when multiple agents are in the same room
            for remote_participant in ctx.room.remote_participants.values():
                if not remote_participant or not remote_participant.identity:
                    continue
                
                # Check if this is ANY agent (own or other agents)
                remote_identity = remote_participant.identity
                is_agent = (
                    remote_identity == local_participant.identity or  # Own audio
                    remote_identity.lower().startswith("agent-") or   # Other agents
                    "agent" in remote_identity.lower()                # Any agent-like identity
                )
                
                if is_agent:
                    # Unsubscribe from ALL agent audio tracks
                    remote_audio_tracks = {
                        k: v for k, v in remote_participant.track_publications.items() 
                        if v.kind == rtc.TrackKind.KIND_AUDIO
                    }
                    total_agent_tracks += len(remote_audio_tracks)
                    
                    print(f"[Agent] 🔍 Found AGENT participant: {remote_identity}")
                    print(f"[Agent] 🔍   - Has {len(remote_audio_tracks)} audio track(s)")
                    
                    for track_sid, track_pub in remote_audio_tracks.items():
                        # Only RemoteTrackPublication has 'subscribed' attribute
                        is_subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed
                        if is_subscribed:
                            subscribed_agent_tracks += 1
                            print(f"[Agent] 🔍   - Track {track_sid}: SUBSCRIBED (THIS CAUSES ECHO!)")
                        else:
                            print(f"[Agent] 🔍   - Track {track_sid}: NOT subscribed (good)")
                        
                        if is_subscribed:
                            try:
                                # Check if set_subscribed exists and is callable
                                if hasattr(track_pub, 'set_subscribed'):
                                    result = track_pub.set_subscribed(False)
                                    # If it returns a coroutine, await it; otherwise it's synchronous
                                    if result is not None:
                                        try:
                                            await result
                                        except TypeError:
                                            # Not awaitable, that's fine - it's synchronous
                                            pass
                                    unsubscribed_count += 1
                                    if remote_identity == local_participant.identity:
                                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OWN audio track {track_sid} (prevents echo!)")
                                    else:
                                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OTHER AGENT audio track {track_sid} from {remote_identity} (prevents echo!)")
                            except Exception as e:
                                print(f"[Agent] ❌ Error unsubscribing from {track_sid}: {e}")
                else:
                    # Log non-agent participants for debugging
                    remote_audio_tracks = {
                        k: v for k, v in remote_participant.track_publications.items() 
                        if v.kind == rtc.TrackKind.KIND_AUDIO
                    }
                    if len(remote_audio_tracks) > 0:
                        print(f"[Agent] 🔍 Found NON-AGENT participant: {remote_identity} ({len(remote_audio_tracks)} audio tracks)")
            
            print(f"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍")
            print(f"[Agent] 🔍 Total agent audio tracks found: {total_agent_tracks}")
            print(f"[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): {subscribed_agent_tracks}")
            print(f"[Agent] 🔍 Unsubscribed tracks: {unsubscribed_count}")
            
            if subscribed_agent_tracks > 0:
                print(f"[Agent] ⚠️⚠️⚠️ WARNING: Found {subscribed_agent_tracks} subscribed agent audio track(s) - THIS IS CAUSING ECHO!")
            if unsubscribed_count > 0:
                print(f"[Agent] ⚠️⚠️⚠️ WARNING: Unsubscribed from {unsubscribed_count} agent audio track(s) - echo was happening!")
        except Exception as e:
            print(f"[Agent] ❌ Error in echo prevention check: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
    
    # Alias for backward compatibility
    unsubscribe_from_own_audio_tracks = unsubscribe_from_agent_audio_tracks
    
    async def handle_local_track_published(publication: rtc.TrackPublication):
        """Handle when agent publishes its own audio track - immediately prevent echo."""
        if publication.kind == rtc.TrackKind.KIND_AUDIO and local_participant:
            try:
                # LocalTrackPublication doesn't have 'subscribed' attribute
                # But we should check if this track appears as a remote track that's subscribed
                print(f"[Agent] 🔇🔇🔇 Local audio track published {publication.sid} - immediately preventing echo...")
                # Immediately unsubscribe from all agent audio (including this new track)
                await unsubscribe_from_agent_audio_tracks()
                # Also schedule another check in case subscription happens asynchronously
                await asyncio.sleep(0.1)
                await unsubscribe_from_agent_audio_tracks()
            except Exception as e:
                print(f"[Agent] Note: Could not check own audio track: {e}")
    
    def on_local_track_published(publication: rtc.TrackPublication):
        """Synchronous wrapper for local track published event."""
        asyncio.create_task(handle_local_track_published(publication))
    
    # Use room's local_track_published event instead of local_participant.on()
    ctx.room.on("local_track_published", on_local_track_published)
    print("[Agent] ✓ Registered handler to prevent subscribing to own audio tracks")
    
    # Also handle track_subscribed events to catch any auto-subscriptions
    async def handle_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):
        """Unsubscribe from agent's own audio tracks if they get auto-subscribed."""
        if not local_participant or publication.kind != rtc.TrackKind.KIND_AUDIO:
            return
        
        # Log ALL track subscriptions for debugging
        participant_identity = None
        try:
            if participant and hasattr(participant, 'identity'):
                participant_identity = participant.identity
            elif hasattr(publication, 'participant') and publication.participant:
                participant_identity = publication.participant.identity
        except Exception:
            pass
        
        print(f"[Agent] 🔍🔍🔍 TRACK SUBSCRIBED EVENT 🔍🔍🔍")
        print(f"[Agent] 🔍 Track SID: {publication.sid}")
        print(f"[Agent] 🔍 Participant: {participant_identity}")
        print(f"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}")
        print(f"[Agent] 🔍 Track kind: {publication.kind}")
        print(f"[Agent] 🔍 Is subscribed: {hasattr(publication, 'subscribed') and publication.subscribed if hasattr(publication, 'subscribed') else 'N/A'}")
        
        # Check if this is ANY agent's track (own or other agents) - unsubscribe from ALL agents
        is_agent_track = False
        try:
            if participant and hasattr(participant, 'identity'):
                participant_identity = participant.identity
                is_agent_track = (
                    participant_identity == local_participant.identity or  # Own audio
                    participant_identity.lower().startswith("agent-") or   # Other agents
                    "agent" in participant_identity.lower()                # Any agent-like identity
                )
            elif hasattr(publication, 'participant') and publication.participant:
                participant_identity = publication.participant.identity
                is_agent_track = (
                    participant_identity == local_participant.identity or
                    participant_identity.lower().startswith("agent-") or
                    "agent" in participant_identity.lower()
                )
        except Exception as e:
            print(f"[Agent] Note: Could not check participant identity: {e}")
        
        if is_agent_track:
            print(f"[Agent] ⚠️⚠️⚠️ CRITICAL: AGENT TRACK SUBSCRIBED - THIS WILL CAUSE ECHO! ⚠️⚠️⚠️")
            print(f"[Agent] ⚠️ Track: {publication.sid}, Participant: {participant_identity}")
            try:
                # Always try to unsubscribe when track_subscribed event fires for agent tracks
                # This event fires when subscription happens, so we must unsubscribe immediately
                if hasattr(publication, 'set_subscribed'):
                    result = publication.set_subscribed(False)
                    # If it returns a coroutine, await it; otherwise it's synchronous
                    if result is not None:
                        try:
                            await result
                        except TypeError:
                            # Not awaitable, that's fine - it's synchronous
                            pass
                    if participant_identity and participant_identity == local_participant.identity:
                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OWN audio track {publication.sid} (prevents echo during conversation!)")
                    else:
                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OTHER AGENT audio track {publication.sid} from {participant_identity} (prevents echo!)")
                # Also trigger a full check to catch any other subscriptions
                asyncio.create_task(unsubscribe_from_agent_audio_tracks())
            except Exception as e:
                print(f"[Agent] ⚠️ Error unsubscribing from agent track: {e}")
                # Still trigger full check even if individual unsubscribe failed
                asyncio.create_task(unsubscribe_from_agent_audio_tracks())
    
    def on_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):
        """Synchronous wrapper for track_subscribed event."""
        asyncio.create_task(handle_track_subscribed(track, publication, participant))
        
        # Capture audio frames from patient for Whisper transcription
        if (track.kind == rtc.TrackKind.KIND_AUDIO and 
            participant and 
            participant.identity and 
            "patient" in participant.identity.lower() and
            not participant.identity.startswith("agent")):
            print(f"[Agent] 🎤 Patient audio track subscribed - setting up Whisper audio capture")
            asyncio.create_task(capture_patient_audio_for_whisper(track))
    
    ctx.room.on("track_subscribed", on_track_subscribed)
    
    # Audio capture function for Whisper - works independently of AgentSession
    async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):
        """Capture audio frames from patient track and buffer for Whisper transcription."""
        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, accumulated_text, realtime_transcription_task
        
        try:
            audio_stream = rtc.AudioStream(track)
            print("[Agent] ✅ AudioStream created for patient track")
            
            # Track audio levels to detect speech
            audio_level_threshold = 0.01  # Minimum audio level to consider as speech
            consecutive_speech_frames = 0
            consecutive_silence_frames = 0
            frames_for_speech = 5  # Need 5 frames of speech to trigger
            frames_for_silence = 10  # Need 10 frames of silence to stop
            
            frame_count = 0
            @audio_stream.on("frame_received")
            def on_audio_frame(frame: rtc.AudioFrame):
                nonlocal patient_audio_buffer, patient_speaking, last_speech_time, frame_count
                nonlocal consecutive_speech_frames, consecutive_silence_frames, accumulated_text, realtime_transcription_task
                
                frame_count += 1
                if frame_count % 100 == 0:  # Log every 100 frames
                    print(f"[Agent] 🎵 Audio frames received: {frame_count} (patient_speaking={patient_speaking})")
                
                try:
                    # Calculate audio level to detect speech
                    import numpy as np
                    if hasattr(frame, 'data'):
                        if isinstance(frame.data, np.ndarray):
                            # Calculate RMS (root mean square) for audio level
                            audio_level = np.sqrt(np.mean(frame.data.astype(np.float32) ** 2))
                            
                            # Detect speech based on audio level
                            if audio_level > audio_level_threshold:
                                consecutive_speech_frames += 1
                                consecutive_silence_frames = 0
                                
                                # Start capturing if we detect speech
                                if not patient_speaking and consecutive_speech_frames >= frames_for_speech:
                                    patient_speaking = True
                                    last_speech_time = time.time()
                                    patient_audio_buffer.clear()
                                    accumulated_text = ""  # Reset accumulated text
                                    print("[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING (detected via audio level) 🎤🎤🎤")
                                    print(f"[Agent] 🎤 Audio level: {audio_level:.4f} (threshold: {audio_level_threshold})")
                                    # Start real-time transcription task
                                    if realtime_transcription_task is None or realtime_transcription_task.done():
                                        realtime_transcription_task = asyncio.create_task(process_realtime_transcription())
                            else:
                                consecutive_speech_frames = 0
                                consecutive_silence_frames += 1
                                
                                # Stop capturing if we detect silence
                                if patient_speaking and consecutive_silence_frames >= frames_for_silence:
                                    patient_speaking = False
                                    last_speech_time = time.time()
                                    print("[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING (detected via audio level) 🎤🎤🎤")
                                    print(f"[Agent] 🎤 Final audio level: {audio_level:.4f}")
                            
                            # Always capture audio if patient is speaking
                            if patient_speaking:
                                # Convert AudioFrame to bytes (PCM 16-bit)
                                audio_data = frame.data.astype(np.int16).tobytes()
                                patient_audio_buffer.append(audio_data)
                                last_speech_time = time.time()
                        else:
                            # Fallback for non-numpy data
                            if patient_speaking:
                                audio_data = bytes(frame.data)
                                patient_audio_buffer.append(audio_data)
                                last_speech_time = time.time()
                except Exception as e:
                    print(f"[Agent] ⚠️ Error processing audio frame: {e}")
                    import traceback
                    print(f"[Agent] Traceback: {traceback.format_exc()}")
            
            print("[Agent] ✅ Audio frame capture set up for Whisper transcription (independent of AgentSession)")
            print("[Agent] ✅ Will detect speech via audio level analysis")
        except Exception as e:
            print(f"[Agent] ⚠️ Error setting up audio capture: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
    print("[Agent] ✓ Registered handler to prevent auto-subscribing to own audio tracks")
    
    # Immediately unsubscribe from any existing own audio tracks
    if local_participant:
        print("[Agent] 🔇🔇🔇 Immediately checking and unsubscribing from own audio tracks...")
        await unsubscribe_from_own_audio_tracks()

    try:
        participant_identity = patient_participant.identity if patient_participant else None
        print(f"[Agent] Starting session with patient: {participant_identity}")
        print(f"[Agent] Room has {len(ctx.room.remote_participants)} remote participants")
        
        # CRITICAL: Wait for patient to enable microphone BEFORE starting session
        # RoomInputOptions works best when tracks already exist
        print("[Agent] ⚠️ Waiting for patient to enable microphone...")
        max_wait = 30  # Wait up to 30 seconds
        wait_start = time.time()
        while time.time() - wait_start < max_wait:
            await ensure_patient_audio_subscription()
            if patient_participant:
                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                               if v.kind == rtc.TrackKind.KIND_AUDIO}
                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]
                if len(unmuted_tracks) > 0:
                    print(f"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session")
                    break
            await asyncio.sleep(1)
        else:
            print("[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s")
            print("[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled")
        
        # Ensure we're subscribed to patient audio before starting session
        await ensure_patient_audio_subscription()
        
        # Configure room input - listen to patient's audio
        # RoomInputOptions tells the session which participant's audio to process
        # Verify RealtimeModel is configured correctly
        # Note: According to LiveKit docs, transcription is enabled by default in AgentSession
        print("[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍")
        print(f"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}")
        print(f"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)")
        print(f"[Agent] ✅ This avoids the double agent participant bug")
        print("[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍")
        
        room_input_opts = RoomInputOptions(
            participant_identity=participant_identity,
        )
        print(f"[Agent] RoomInputOptions configured:")
        print(f"[Agent]   - participant_identity: {participant_identity}")
        print(f"[Agent]   - This tells the session to listen to: {participant_identity}")
        
        # Verify patient participant exists and has audio
        if patient_participant:
            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                           if v.kind == rtc.TrackKind.KIND_AUDIO}
            print(f"[Agent]   - Patient has {len(audio_tracks)} audio track(s)")
            for track_sid, track_pub in audio_tracks.items():
                print(f"[Agent]     Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
        
        print(f"[Agent] Starting AgentSession with RoomInputOptions...")
        print(f"[Agent] ⚠️ CRITICAL: Verifying patient participant before session start...")
        if not patient_participant:
            print("[Agent] ❌❌❌ ERROR: patient_participant is None!")
            print("[Agent] ❌ Cannot start session without patient participant")
            return
        print(f"[Agent] ✓ Patient participant exists: {patient_participant.identity}")
        
        # Double-check audio tracks exist right before starting
        audio_tracks_check = {k: v for k, v in patient_participant.track_publications.items() 
                             if v.kind == rtc.TrackKind.KIND_AUDIO}
        print(f"[Agent] ⚠️ Audio tracks check before session.start(): {len(audio_tracks_check)}")
        if len(audio_tracks_check) == 0:
            print("[Agent] ⚠️⚠️⚠️ WARNING: No audio tracks found right before session.start()!")
            print("[Agent] ⚠️ Patient must enable microphone BEFORE session starts")
            print("[Agent] ⚠️ Session will start but won't receive audio until patient enables mic")
        else:
            for track_sid, track_pub in audio_tracks_check.items():
                print(f"[Agent] ✓ Found track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
        
        # NOTE: We're using OpenAI Whisper API directly for transcription, not LiveKit's plugin
        # The LiveKit transcription stream handler is disabled to avoid double agent participant bug
        # The entire transcription handler code has been removed
        print("[Agent] ✅ Using OpenAI Whisper API for transcription (LiveKit plugin disabled)")
        
        # Removed: async_handle_transcription_stream function
        # Removed: handle_transcription_stream wrapper
        # Removed: ctx.room.register_text_stream_handler registration
        
        # DEBUG: Verify transcription config before starting session
        print("[Agent] 🔍🔍🔍 PRE-START TRANSCRIPTION VERIFICATION 🔍🔍🔍")
        try:
            if hasattr(session, 'llm') and session.llm:
                llm = session.llm
                print(f"[Agent] 🔍 Session LLM type: {type(llm).__name__}")
                print(f"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}")
                
                # Check for transcription config
                if hasattr(llm, 'input_audio_transcription'):
                    print(f"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}")
                elif hasattr(llm, 'inputAudioTranscription'):
                    print(f"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}")
                elif hasattr(llm, '_config'):
                    config = getattr(llm, '_config', {})
                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')
                    if trans_config:
                        print(f"[Agent] ✅ Found transcription in _config: {trans_config}")
                    else:
                        print("[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!")
                        print(f"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}")
                else:
                    print("[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!")
                    print("[Agent] ⚠️ This may mean transcription is not enabled!")
            else:
                print("[Agent] ⚠️ Session has no LLM attribute!")
        except Exception as e:
            print(f"[Agent] ⚠️ Could not verify transcription config: {e}")
        print("[Agent] 🔍🔍🔍 END PRE-START VERIFICATION 🔍🔍🔍")
        
        await session.start(
            room=ctx.room,
            agent=agent,
            room_input_options=room_input_opts,
        )
        print(f"[Agent] ✓ Session.start() completed")
        print("[Agent] ✓ Session started successfully")
        
        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts
        # Session.start() may cause auto-subscription to own audio, causing echo
        print("[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...")
        print("[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍")
        await unsubscribe_from_agent_audio_tracks()
        print("[Agent] ✓✓✓ Post-session-start anti-echo check completed")
        
        # Verify session is actually listening
        print(f"[Agent] ⚠️ Post-start verification:")
        room_input_identity = getattr(room_input_opts, 'participant_identity', None)
        patient_identity = patient_participant.identity if patient_participant else None
        print(f"[Agent]   - RoomInputOptions participant_identity: {room_input_identity}")
        print(f"[Agent]   - Patient participant identity: {patient_identity}")
        if room_input_identity == patient_identity:
            print(f"[Agent]   ✅ MATCH - RoomInputOptions correctly configured!")
        else:
            print(f"[Agent]   ❌❌❌ MISMATCH - This will prevent transcription!")
            print(f"[Agent]   ❌ RoomInputOptions is listening to: {room_input_identity}")
            print(f"[Agent]   ❌ But patient is: {patient_identity}")
        
        # Check if session has access to room audio
        print(f"[Agent] ⚠️ Session audio input verification:")
        print(f"[Agent]   - Session room: {session.room.name if hasattr(session, 'room') and session.room else 'Not set'}")
        print(f"[Agent]   - Session agent: {session.agent.__class__.__name__ if hasattr(session, 'agent') and session.agent else 'Not set'}")
        print(f"[Agent]   - Session room_input_options: {session.room_input_options if hasattr(session, 'room_input_options') else 'Not set'}")
        print("[Agent] " + "="*60)
        print("[Agent] 📊 DIAGNOSTIC SUMMARY:")
        print(f"[Agent]   ✓ Patient participant: {participant_identity}")
        print(f"[Agent]   ✓ RoomInputOptions: listening to {participant_identity}")
        if patient_participant:
            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                           if v.kind == rtc.TrackKind.KIND_AUDIO}
            print(f"[Agent]   ✓ Patient audio tracks: {len(audio_tracks)}")
            for track_sid, track_pub in audio_tracks.items():
                print(f"[Agent]     - {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
        print("[Agent] " + "="*60)
        print("[Agent] 🔊 PATIENT INSTRUCTIONS:")
        print("[Agent]   1. Make sure microphone is enabled (not muted)")
        print("[Agent]   2. Speak clearly into microphone")
        print("[Agent]   3. Wait for AI to respond")
        print("[Agent] 🔊 EXPECTED LOGS WHEN PATIENT SPEAKS:")
        print("[Agent]   → 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT")
        print("[Agent]   → 🎤🎤🎤 PATIENT STARTED SPEAKING")
        print("[Agent]   → 🎤🎤🎤 PATIENT STOPPED SPEAKING")
        print("[Agent]   → 🔊 Patient speech detected: '...'")
        print("[Agent] " + "="*60)
        
        # Check audio subscription again after session starts
        await asyncio.sleep(2)
        await ensure_patient_audio_subscription()
        
        # Log current state
        print(f"[Agent] 📊 Current transcript: {len(agent.transcript)} messages")
        if len(agent.transcript) == 0:
            print("[Agent] ⚠️ Transcript is empty - waiting for patient to speak...")
            print("[Agent] ⚠️ Summary/diagnosis will only generate after conversation starts")
        
        # CRITICAL: Start continuous echo prevention task
        # This continuously monitors and unsubscribes from agent audio tracks to prevent echo
        async def continuous_echo_prevention():
            """Continuously monitor and unsubscribe from agent audio tracks to prevent echo."""
            while True:
                try:
                    await asyncio.sleep(1)  # Check every 1 second
                    # Continuously unsubscribe from agent audio tracks
                    await unsubscribe_from_agent_audio_tracks()
                except asyncio.CancelledError:
                    print("[Agent] Continuous echo prevention task cancelled")
                    raise
                except Exception as e:
                    print(f"[Agent] Error in continuous echo prevention: {e}")
        
        # Start continuous echo prevention task
        echo_prevention_task = asyncio.create_task(continuous_echo_prevention())
        print("[Agent] ✓ Started continuous echo prevention task (checks every 1 second)")
        
        # Start periodic audio diagnostics
        async def periodic_audio_diagnostics():
            """Periodically check if audio is being received."""
            while True:
                await asyncio.sleep(10)  # Check every 10 seconds
                if not patient_participant:
                    print("[Agent] ⚠️ [DIAGNOSTIC] Patient participant is None")
                    continue
                
                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                               if v.kind == rtc.TrackKind.KIND_AUDIO}
                print(f"[Agent] ⚠️ [DIAGNOSTIC] Patient has {len(audio_tracks)} audio track(s)")
                for track_sid, track_pub in audio_tracks.items():
                    print(f"[Agent] ⚠️ [DIAGNOSTIC] Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
                
                if len(agent.transcript) == 0:
                    print("[Agent] ⚠️ [DIAGNOSTIC] No transcription yet - audio may not be reaching session")
                    print("[Agent] ⚠️ [DIAGNOSTIC] Expected events when patient speaks:")
                    print("[Agent]      1. 🎵 AUDIO DATA RECEIVED FROM PATIENT")
                    print("[Agent]      2. 🎤 PATIENT STARTED SPEAKING")
                    print("[Agent]      3. 🎤 PATIENT STOPPED SPEAKING")
                    print("[Agent]      4. 🔊 PATIENT SPEECH COMMITTED")
                else:
                    print(f"[Agent] ✓ [DIAGNOSTIC] Transcription working! {len(agent.transcript)} messages captured")
        
        # Start diagnostics task
        asyncio.create_task(periodic_audio_diagnostics())
        print("[Agent] ✓ Started periodic audio diagnostics (every 10s)")
    except Exception as e:
        print(f"[Agent] ✗ ERROR starting session: {e}")
        import traceback
        print(f"[Agent] Traceback: {traceback.format_exc()}")
        print("[Agent] Check your LiveKit and OpenAI configuration")
        print("[Agent] Common issues:")
        print("[Agent]   1. OPENAI_API_KEY not set or invalid")
        print("[Agent]   2. Patient not connected or microphone disabled")
        print("[Agent]   3. LiveKit connection issues")
        return

    # Initial greeting - instructions are already set in agent creation
    # The agent will greet naturally based on its instructions when patient speaks
    try:
        initial_greeting_instruction = build_initial_greeting(patient_data)
        print(f"[Agent] 📢 Initial greeting instruction prepared")
        print("[Agent] ✓ Agent instructions already include greeting guidance")
        print("[Agent] 🔊 Agent will greet patient when patient speaks")
        print("[Agent] The agent's instructions include: greet warmly, introduce yourself, ask how they're feeling")
    except Exception as e:
        print(f"[Agent] ✗ ERROR preparing initial greeting: {e}")
        import traceback
        print(f"[Agent] Traceback: {traceback.format_exc()}")
        # Continue anyway - agent should still respond to speech

    print("[Agent] Session running - AI Mode active")
    print("[Agent] - AI speaks to patient, nurse mic disabled")
    print("[Agent] - When nurse takes over: AI listens, generates diagnosis")
    print(f"[Agent] Patient participant: {patient_participant.identity if patient_participant else 'None'}")
    print(f"[Agent] Listening for patient speech...")
    
    # CRITICAL: Periodic check to prevent agent from subscribing to its own audio (prevents echo)
    async def periodic_anti_echo_check():
        """Periodically check and unsubscribe from agent's own audio tracks to prevent echo."""
        check_count = 0
        try:
            while True:
                await asyncio.sleep(0.2)  # Check every 0.2 seconds - extremely aggressive prevention
                check_count += 1
                # Every 5 checks (1 second), log a summary
                if check_count % 5 == 0:
                    print(f"[Agent] 🔍 Periodic anti-echo check #{check_count} (every 0.2s)")
                await unsubscribe_from_agent_audio_tracks()
        except Exception as e:
            print(f"[Agent] Error in anti-echo check: {e}")
    
    # Start anti-echo check immediately (before session starts)
    anti_echo_task = asyncio.create_task(periodic_anti_echo_check())
    print("[Agent] ✓✓✓ Started extremely aggressive anti-echo check (every 0.2s)")
    
    # Also add periodic participant audit to detect duplicate agents
    async def periodic_participant_audit():
        """Periodically audit all participants to detect duplicate agents or subscription issues."""
        try:
            while True:
                await asyncio.sleep(5)  # Check every 5 seconds
                print(f"[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍")
                print(f"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}")
                print(f"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}")
                
                agent_count = 0
                for participant in ctx.room.remote_participants.values():
                    if not participant or not participant.identity:
                        continue
                    is_agent = "agent" in participant.identity.lower()
                    if is_agent:
                        agent_count += 1
                        audio_tracks = {
                            k: v for k, v in participant.track_publications.items() 
                            if v.kind == rtc.TrackKind.KIND_AUDIO
                        }
                        subscribed_tracks = sum(1 for t in audio_tracks.values() 
                                                if hasattr(t, 'subscribed') and t.subscribed)
                        print(f"[Agent] 🔍 AGENT FOUND: {participant.identity}")
                        print(f"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}")
                        print(f"[Agent] 🔍   - Subscribed tracks: {subscribed_tracks} (CAUSES ECHO IF > 0)")
                        if subscribed_tracks > 0:
                            print(f"[Agent] ⚠️⚠️⚠️ WARNING: Agent {participant.identity} has {subscribed_tracks} subscribed audio track(s) - THIS CAUSES ECHO!")
                
                if agent_count > 1:
                    print(f"[Agent] ⚠️⚠️⚠️ WARNING: Found {agent_count} agents in room - this may cause echo!")
                print(f"[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍")
        except Exception as e:
            print(f"[Agent] Error in participant audit: {e}")
    
    # Start participant audit
    asyncio.create_task(periodic_participant_audit())
    print("[Agent] ✓ Started periodic participant audit (every 5s)")
    
    # Periodic check to ensure patient audio tracks are subscribed
    async def periodic_audio_check():
        """Periodically check and ensure patient audio tracks are subscribed."""
        try:
            while True:
                await asyncio.sleep(5)  # Check every 5 seconds
                if not patient_participant:
                    print("[Agent] ⚠️ Periodic check: No patient_participant object")
                    continue
                
                try:
                    # Check if participant is still connected
                    if not hasattr(patient_participant, 'track_publications'):
                        print("[Agent] ⚠️ Periodic check: Patient participant has no track_publications attribute")
                        continue
                    
                    all_tracks = patient_participant.track_publications
                    audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}
                    
                    if len(audio_tracks) == 0:
                        print("[Agent] ⚠️ Periodic check: Patient has no audio tracks")
                        print(f"[Agent]    Patient participant identity: {patient_participant.identity}")
                        print(f"[Agent]    Total tracks: {len(all_tracks)}")
                        print(f"[Agent]    This might mean:")
                        print(f"[Agent]      1. Patient hasn't enabled microphone yet")
                        print(f"[Agent]      2. Patient disconnected")
                        print(f"[Agent]      3. Browser blocked microphone access")
                        continue
                    
                    # Log track status
                    for track_sid, track_pub in audio_tracks.items():
                        print(f"[Agent] 📊 Periodic check: Track {track_sid}")
                        print(f"[Agent]    muted={track_pub.muted}, subscribed={track_pub.subscribed}")
                        if track_pub.muted:
                            print(f"[Agent]    ⚠️ Track is MUTED - patient needs to unmute")
                        if not track_pub.subscribed:
                            print(f"[Agent]    ⚠️ Track is NOT subscribed")
                    
                    for track_sid, track_pub in audio_tracks.items():
                        if not track_pub.subscribed:
                            print(f"[Agent] ⚠️ Periodic check: Track {track_sid} not subscribed")
                            print(f"[Agent]    (Tracks should auto-subscribe via RoomInputOptions)")
                        if track_pub.muted:
                            print(f"[Agent] ⚠️⚠️⚠️ CRITICAL: Patient audio track {track_sid} is MUTED!")
                            print(f"[Agent] ⚠️ Patient microphone is muted - agent cannot hear patient speech")
                            print(f"[Agent] ⚠️ Patient must unmute their microphone in the patient call window")
                            print(f"[Agent] ⚠️ No conversation transcript will be generated while muted")
                            print(f"[Agent] ⚠️ Auto-reports (summary/diagnosis) will NOT trigger without patient speech")
                except Exception as e:
                    print(f"[Agent] Error in periodic audio check: {e}")
        except asyncio.CancelledError:
            print("[Agent] Periodic audio check cancelled")
            raise
    
    # Start periodic audio check
    periodic_check_task = asyncio.create_task(periodic_audio_check())
    print("[Agent] ✓ Started periodic audio subscription check")
    
    # Verify patient has audio track
    if patient_participant:
        # Get all track publications and filter for audio
        try:
            all_tracks = patient_participant.track_publications
            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}
            print(f"[Agent] Patient has {len(audio_tracks)} audio track(s)")
            for track_pub in audio_tracks.values():
                print(f"[Agent]   - Track: {track_pub.sid}, muted: {track_pub.muted}, subscribed: {track_pub.subscribed}")
            if len(audio_tracks) == 0:
                print("[Agent] ⚠️ WARNING: Patient has no audio tracks! Make sure patient's microphone is enabled.")
                print("[Agent] Patient should click 'Start Call Audio' button and enable microphone")
        except AttributeError as e:
            print(f"[Agent] Note: Could not check audio tracks: {e}")
            print("[Agent] This is okay - tracks will be available when patient speaks")
    else:
        print("[Agent] ⚠️ WARNING: No patient participant found!")


if __name__ == "__main__":
    print("[Agent] ========================================")
    print("[Agent] Nurse Portal AI Voice Agent Starting...")
    print("[Agent] ========================================")
    print(f"[Agent] OPENAI_API_KEY set: {bool(OPENAI_API_KEY)}")
    print(f"[Agent] CLAUDE_API_KEY set: {bool(CLAUDE_API_KEY)}")
    print("[Agent] Waiting for job assignments from LiveKit...")
    print("[Agent] ========================================")
    agents.cli.run_app(agents.WorkerOptions(entrypoint_fnc=entrypoint))

```

---

#### Message 4: `assistant`

**Text Block:**

```text
I can see the issue! The transcription is not working because the agent is trying to use **OpenAI Whisper API** but it's **not capturing audio frames properly** from the patient. Looking at the logs, you can see:

Key observations from the logs:
1. ✅ Patient audio track exists (`TR_AM9YdGDc22zNFH`)
2. ✅ Track is subscribed and not muted  
3. ❌ **NO audio data is being received** (missing `🎵 AUDIO DATA RECEIVED FROM PATIENT` logs)

The problem is that the audio capture logic depends on the `track_subscribed` event, but **this event may not be firing** because the track was already subscribed before the handler was registered.

Let me check the specific audio capture setup:
```

**Tool Use:** `regex_search` (ID: toolu_01TT5yFD2Skzw3xmjUm1mYmn)

**Arguments:**

```json
{
  "query": "capture_patient_audio_for_whisper",
  "searchIn": "agent/*.py"
}
```

---

#### Message 5: `user`

**Tool Result:** toolu_01TT5yFD2Skzw3xmjUm1mYmn
**Status:** ✅ Success

**Content:**

```text
Found 2 match(es) in 1 file(s) for "capture_patient_audio_for_whisper":

agent/agent.py:
  Line 1990: asyncio.create_task(capture_patient_audio_for_whisper(track))
  Line 1995: async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):

Use read_file with file path and line numbers to see full context.
```

---

#### Message 6: `assistant`

**Text Block:**

```text
The issue is clear now! The `capture_patient_audio_for_whisper` function is only called when `track_subscribed` event fires, but **the patient audio track is already subscribed when the agent starts**, so the event never fires.

**Solution**: We need to manually trigger audio capture for already-subscribed tracks.

Let me fix this:
```

**Tool Use:** `apply_diff` (ID: toolu_01XtsjcAExY6FeywZPYawRqP)

**Arguments:**

```json
{
  "path": "agent/agent.py",
  "search": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # Configure room input - listen to patient's audio\n    # RoomInputOptions tells the session which participant's audio to process\n    # Verify RealtimeModel is configured correctly\n    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n    print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n    print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n    print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n    print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n    print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")",
  "replace": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # CRITICAL FIX: Manually trigger audio capture for already-subscribed tracks\n    # The track_subscribed event won't fire for tracks that are already subscribed\n    print(\"[Agent] 🔍 Checking for already-subscribed patient audio tracks...\")\n    if patient_participant:\n        audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                       if v.kind == rtc.TrackKind.KIND_AUDIO}\n        for track_sid, track_pub in audio_tracks.items():\n            if track_pub.subscribed and hasattr(track_pub, 'track'):\n                print(f\"[Agent] 🎤 Found already-subscribed track {track_sid} - setting up Whisper audio capture\")\n                # Manually trigger audio capture for this track\n                asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n            elif track_pub.subscribed:\n                print(f\"[Agent] ⚠️ Track {track_sid} is subscribed but has no track object yet\")\n    \n    # Configure room input - listen to patient's audio\n    # RoomInputOptions tells the session which participant's audio to process\n    # Verify RealtimeModel is configured correctly\n    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n    print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n    print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n    print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n    print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n    print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")"
}
```

---

#### Message 7: `user`

**Tool Result:** toolu_01XtsjcAExY6FeywZPYawRqP
**Status:** ✅ Success

**Content:**

```text
✅ Applied changes to agent/agent.py
Match type: lineTrimmed
Line 2109: +13 -0
```

---

#### Message 8: `assistant`

**Text Block:**

```text
Good! Now we need to make sure this happens **after** the `capture_patient_audio_for_whisper` function is defined. Let me check where that function is defined and move our fix to after the session starts:
```

**Tool Use:** `regex_search` (ID: toolu_01LSjMUDtuG85d9GHKRPdfy4)

**Arguments:**

```json
{
  "query": "async def capture_patient_audio_for_whisper",
  "searchIn": "agent/agent.py",
  "includeContext": true
}
```

---

#### Message 9: `user`

**Tool Result:** toolu_01LSjMUDtuG85d9GHKRPdfy4
**Status:** ✅ Success

**Content:**

```text
Found 1 match(es) in 1 file(s) for "async def capture_patient_audio_for_whisper":

agent/agent.py:
  Line 1995: async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):

Use read_file with file path and line numbers to see full context.
```

---

#### Message 10: `assistant`

**Text Block:**

```text
Now let me check where the session.start() is called and add the fix right after it:
```

**Tool Use:** `regex_search` (ID: toolu_01C4i6FAbiPpcCqD4PwnGaXr)

**Arguments:**

```json
{
  "query": "await session\\.start\\(",
  "searchIn": "agent/agent.py",
  "includeContext": true
}
```

---

#### Message 11: `user`

**Tool Result:** toolu_01C4i6FAbiPpcCqD4PwnGaXr
**Status:** ✅ Success

**Content:**

```text
Found 1 match(es) in 1 file(s) for "await session\.start\(":

agent/agent.py:
  Line 2209: await session.start(

Use read_file with file path and line numbers to see full context.
```

---

#### Message 12: `assistant`

**Text Block:**

```text
Perfect! Now let me add the fix right after session.start() completes:
```

**Tool Use:** `apply_diff` (ID: toolu_019kQxgmExUPsQxxwT1bMBtE)

**Arguments:**

```json
{
  "path": "agent/agent.py",
  "search": "        print(f\"[Agent] ✓ Session.start() completed\")\n        print(\"[Agent] ✓ Session started successfully\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts\n        # Session.start() may cause auto-subscription to own audio, causing echo\n        print(\"[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...\")\n        print(\"[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍\")\n        await unsubscribe_from_agent_audio_tracks()\n        print(\"[Agent] ✓✓✓ Post-session-start anti-echo check completed\")",
  "replace": "        print(f\"[Agent] ✓ Session.start() completed\")\n        print(\"[Agent] ✓ Session started successfully\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts\n        # Session.start() may cause auto-subscription to own audio, causing echo\n        print(\"[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...\")\n        print(\"[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍\")\n        await unsubscribe_from_agent_audio_tracks()\n        print(\"[Agent] ✓✓✓ Post-session-start anti-echo check completed\")\n        \n        # CRITICAL FIX: Manually trigger audio capture for already-subscribed patient tracks\n        # The track_subscribed event won't fire for tracks that were already subscribed before the handler was registered\n        print(\"[Agent] 🎤🎤🎤 MANUALLY SETTING UP AUDIO CAPTURE FOR EXISTING PATIENT TRACKS 🎤🎤🎤\")\n        if patient_participant:\n            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                           if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent] Found {len(audio_tracks)} patient audio track(s)\")\n            for track_sid, track_pub in audio_tracks.items():\n                print(f\"[Agent] 🔍 Checking track {track_sid}: subscribed={track_pub.subscribed}\")\n                if track_pub.subscribed:\n                    # Check if track object is available\n                    if hasattr(track_pub, 'track') and track_pub.track:\n                        print(f\"[Agent] ✅ Track {track_sid} has track object - setting up Whisper audio capture\")\n                        asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n                    else:\n                        print(f\"[Agent] ⚠️ Track {track_sid} is subscribed but track object not available yet\")\n                        print(f\"[Agent] ⚠️ Waiting for track object...\")\n                        # Wait a bit for track object to become available\n                        await asyncio.sleep(1)\n                        if hasattr(track_pub, 'track') and track_pub.track:\n                            print(f\"[Agent] ✅ Track {track_sid} track object now available - setting up capture\")\n                            asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n                        else:\n                            print(f\"[Agent] ❌ Track {track_sid} track object still not available\")\n                else:\n                    print(f\"[Agent] ⚠️ Track {track_sid} is not subscribed yet\")\n        else:\n            print(\"[Agent] ⚠️ No patient participant found\")\n        print(\"[Agent] 🎤🎤🎤 AUDIO CAPTURE SETUP COMPLETE 🎤🎤🎤\")"
}
```

---

#### Message 13: `user`

**Tool Result:** toolu_019kQxgmExUPsQxxwT1bMBtE
**Status:** ✅ Success

**Content:**

```text
✅ Applied changes to agent/agent.py
Match type: exact
Line 2214: +30 -0
```

---

#### Message 14: `assistant`

**Text Block:**

```text
Excellent! Now I also need to remove the duplicate fix I added earlier (before the function was defined). Let me remove that:
```

**Tool Use:** `apply_diff` (ID: toolu_01KjGCKB4AtXLB5xc1qS1oMQ)

**Arguments:**

```json
{
  "path": "agent/agent.py",
  "search": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # CRITICAL FIX: Manually trigger audio capture for already-subscribed tracks\n    # The track_subscribed event won't fire for tracks that are already subscribed\n    print(\"[Agent] 🔍 Checking for already-subscribed patient audio tracks...\")\n    if patient_participant:\n        audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                       if v.kind == rtc.TrackKind.KIND_AUDIO}\n        for track_sid, track_pub in audio_tracks.items():\n            if track_pub.subscribed and hasattr(track_pub, 'track'):\n                print(f\"[Agent] 🎤 Found already-subscribed track {track_sid} - setting up Whisper audio capture\")\n                # Manually trigger audio capture for this track\n                asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n            elif track_pub.subscribed:\n                print(f\"[Agent] ⚠️ Track {track_sid} is subscribed but has no track object yet\")\n    \n    # Configure room input - listen to patient's audio",
  "replace": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # Configure room input - listen to patient's audio"
}
```

---

#### Message 15: `user`

**Tool Result:** toolu_01KjGCKB4AtXLB5xc1qS1oMQ
**Status:** ✅ Success

**Content:**

```text
✅ Applied changes to agent/agent.py
Match type: exact
Line 2109: +0 -14
```

---

#### Message 16: `assistant`

**Text Block:**

```text
Perfect! Now let's verify the changes and check for any Python syntax errors:
```

**Tool Use:** `execute_command` (ID: toolu_01Xavccm4MZ6No93Nw3E2MHe)

**Arguments:**

```json
{
  "command": "cd agent && python -m py_compile agent.py"
}
```

---

#### Message 17: `user`

**Tool Result:** toolu_01Xavccm4MZ6No93Nw3E2MHe
**Status:** ❌ Error

**Content:**

```text
ERROR: Command failed: 'python' is not recognized as an internal or external command,
operable program or batch file.

Command failed: cd agent && python -m py_compile agent.py
'python' is not recognized as an internal or external command,
operable program or batch file.

```

---

#### Message 18: `assistant`

**Text Block:**

```text
Let me try with python3:
```

**Tool Use:** `execute_command` (ID: toolu_01S2uitVWeqKx3QDEfbtgvYu)

**Arguments:**

```json
{
  "command": "cd agent && python3 -m py_compile agent.py"
}
```

---

#### Message 19: `user`

**Tool Result:** toolu_01S2uitVWeqKx3QDEfbtgvYu
**Status:** ❌ Error

**Content:**

```text
ERROR: Command failed: 'python3' is not recognized as an internal or external command,
operable program or batch file.

Command failed: cd agent && python3 -m py_compile agent.py
'python3' is not recognized as an internal or external command,
operable program or batch file.

```

---

#### Message 20: `assistant`

**Text Block:**

```text
Let me check the workspace to find the correct Python command:
```

**Tool Use:** `execute_command` (ID: toolu_01AKBAHiouQzxLDftNCj2Vw4)

**Arguments:**

```json
{
  "command": "where python"
}
```

---

#### Message 21: `user`

**Tool Result:** toolu_01AKBAHiouQzxLDftNCj2Vw4
**Status:** ❌ Error

**Content:**

```text
ERROR: Command failed: 'where' is not recognized as an internal or external command,
operable program or batch file.

Command failed: where python
'where' is not recognized as an internal or external command,
operable program or batch file.

```

---

#### Message 22: `assistant`

**Text Block:**

```text
Let me check if there's a requirements file to see what we're working with:
```

**Tool Use:** `list_directory` (ID: toolu_01177NNX77o4J6wPAfD9fmTK)

**Arguments:**

```json
{
  "path": "agent"
}
```

---

#### Message 23: `user`

**Tool Result:** toolu_01177NNX77o4J6wPAfD9fmTK
**Status:** ✅ Success

**Content:**

```text
📁 Directory: agent
Path: d:\office work\demo\agent

Files and Directories:
  FILE: .env.local
  FILE: agent.py
  FILE: README.md
  FILE: requirements.txt

🔍 Intelligent Analysis:

💡 Suggested Actions:
  1. Read requirements.txt to see Python dependencies
  2. Check for virtual environment activation
```

---

#### Message 24: `user`

```text
File: d:\office work\demo\agent\agent.py
Language: python
Context around cursor:
```python
"""
Nurse Portal AI Voice Agent
Using OpenAI Realtime API for speech-to-speech (faster, more natural)

Documentation:
- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime
- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/

Modes:
1. AI Mode (default): AI speaks to patient, nurse mic disabled
2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis
```

Question: PS D:\office work\demo\agent> uv run agent.py dev
  File "D:\office work\demo\agent\agent.py", line 2110
    await ensure_patient_audio_subscription()
    ^^^^^
SyntaxError: expected 'except' or 'finally' block
```

---

#### Message 25: `assistant`

**Text Block:**

```text
I see the syntax error! It looks like there's a `try` block without a matching `except` or `finally`. Let me search for the problematic try block:
```

**Tool Use:** `regex_search` (ID: toolu_01Nt9GjmMeLWSimNT8fCCuuL)

**Arguments:**

```json
{
  "query": "try:\\s*\\n.*await ensure_patient_audio_subscription",
  "searchIn": "agent/agent.py",
  "includeContext": true,
  "maxResults": 5
}
```

---

#### Message 26: `user`

**Tool Result:** toolu_01Nt9GjmMeLWSimNT8fCCuuL
**Status:** ✅ Success

**Content:**

```text
No matches found for "try:\s*\n.*await ensure_patient_audio_subscription"

Searched in: d:\office work\demo

Tips:
  - Check spelling and try different keywords
  - Use simpler patterns (e.g., 'User' instead of 'class User')
  - For files: try '*.prisma' or 'schema.prisma'
  - For content: try partial words or common terms
```

---

#### Message 27: `assistant`

**Text Block:**

```text
Let me check around line 2110:
```

**Tool Use:** `regex_search` (ID: toolu_01HVYeH6H4vgy9aA5k8nKsAK)

**Arguments:**

```json
{
  "query": "ensure_patient_audio_subscription",
  "searchIn": "agent/agent.py",
  "includeContext": true
}
```

---

#### Message 28: `user`

**Tool Result:** toolu_01HVYeH6H4vgy9aA5k8nKsAK
**Status:** ✅ Success

**Content:**

```text
Found 4 match(es) in 1 file(s) for "ensure_patient_audio_subscription":

agent/agent.py:
  Line 1692: async def ensure_patient_audio_subscription():
  Line 2096: await ensure_patient_audio_subscription()
  Line 2110: await ensure_patient_audio_subscription()
  Line 2282: await ensure_patient_audio_subscription()

Use read_file with file path and line numbers to see full context.
```

---

#### Message 29: `assistant`

**Text Block:**

```text
Let me read the area around line 2110 to see the try block:
```

**Tool Use:** `read_file` (ID: toolu_01TS53FQTzHABvDM7qP3YnwY)

**Arguments:**

```json
{
  "path": "agent/agent.py"
}
```

---

#### Message 30: `user`

**Tool Result:** toolu_01TS53FQTzHABvDM7qP3YnwY
**Status:** ✅ Success

**Content:**

```text
"""
Nurse Portal AI Voice Agent
Using OpenAI Realtime API for speech-to-speech (faster, more natural)

Documentation:
- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime
- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/

Modes:
1. AI Mode (default): AI speaks to patient, nurse mic disabled
2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis

Configuration:
- Model: gpt-4o-realtime-preview (OpenAI Realtime API)
- Voice: shimmer (natural English voice)
- Instructions: Set via Agent class (not RealtimeModel)
- VAD: Silero for voice activity detection
"""

from dotenv import load_dotenv
import os
import json
import asyncio
import httpx
import time
import io
import wave
from typing import Optional

from livekit import agents, rtc
from livekit.agents import AgentSession, Agent, RoomInputOptions
from livekit.plugins import openai as livekit_openai, silero
import openai  # Direct OpenAI client for Whisper API

load_dotenv(".env.local")

CLAUDE_API_KEY = os.getenv("CLAUDE_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

# Check for required API keys
if not OPENAI_API_KEY:
    print("[Agent] WARNING: OPENAI_API_KEY not set! Agent will not be able to respond.")
    print("[Agent] Please set OPENAI_API_KEY in your .env.local file")

# Initialize OpenAI client for Whisper transcription
openai_client = None
if OPENAI_API_KEY:
    openai_client = openai.AsyncOpenAI(api_key=OPENAI_API_KEY)
    print("[Agent] ✓ OpenAI client initialized for Whisper transcription")
else:
    print("[Agent] ⚠️ OpenAI client not initialized - Whisper transcription will not work")

async def _generate_json_with_openai(system_prompt: str, user_content: str, *, model: str = "gpt-4o-mini", max_tokens: int = 1024) -> dict | None:
    """Generate a JSON object using OpenAI Chat Completions (fallback when Claude is not available)."""
    if not OPENAI_API_KEY:
        print("[Agent] OPENAI_API_KEY not set, cannot use OpenAI fallback for JSON generation")
        return None

    try:
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {OPENAI_API_KEY}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": model,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_content},
                    ],
                    "response_format": {"type": "json_object"},
                    "temperature": 0.2,
                    "max_tokens": max_tokens,
                },
                timeout=30.0,
            )
            data = resp.json()
            content = (
                data.get("choices", [{}])[0]
                .get("message", {})
                .get("content")
            )
            if content:
                return json.loads(content)
    except Exception as e:
        print(f"[Agent] OpenAI JSON fallback error: {e}")

    return None


# ---------- Claude helper for differential diagnosis ----------

async def generate_differential_diagnosis(transcript: list[str], patient_data: dict) -> dict | None:
    """Call Claude to generate differential diagnosis based on symptoms."""
    if not CLAUDE_API_KEY and not OPENAI_API_KEY:
        print("[Agent] No Claude/OpenAI key available, skipping differential diagnosis")
        return None

    system_prompt = """You are a clinical decision support assistant.
Based on the patient's symptoms, medical history, and vitals, generate a differential diagnosis.

Return ONLY valid JSON in this exact schema:
{
  "identified_symptoms": ["symptom1", "symptom2"],
  "differential_diagnosis": [
    {
      "condition": "Condition Name",
      "probability": "high/medium/low",
      "reasoning": "Brief explanation why this condition is considered",
      "red_flags": ["any urgent warning signs"]
    }
  ],
  "recommended_tests": ["test1", "test2"],
  "urgency_level": "routine/urgent/emergent",
  "clinical_notes": "Brief note for the nurse"
}

Consider:
- Patient's age and existing conditions
- Current medications (drug interactions)
- Known allergies
- Current vitals (abnormalities)
- Symptom onset and progression
- Red flags requiring immediate attention

List up to 5 most likely conditions in order of probability."""

    user_content = f"""
=== PATIENT DATA ===
Name: {patient_data.get('patientName', 'Unknown')}
Age: {patient_data.get('patientAge', 'Unknown')}
Known Conditions: {', '.join(patient_data.get('conditions', [])) or 'None'}

=== CURRENT VITALS ===
Blood Pressure: {patient_data.get('vitals', {}).get('bp', 'N/A')} mmHg
Blood Sugar: {patient_data.get('vitals', {}).get('sugar', 'N/A')} mg/dL
Heart Rate: {patient_data.get('vitals', {}).get('heartRate', 'N/A')} bpm
SpO2: {patient_data.get('vitals', {}).get('spo2', 'N/A')}%

=== MEDICAL HISTORY ===
Medications: {', '.join(patient_data.get('medicalHistory', {}).get('medications', [])) or 'None'}
Allergies: {', '.join(patient_data.get('medicalHistory', {}).get('allergies', [])) or 'None'}
Previous Notes: {patient_data.get('medicalHistory', {}).get('notes', 'None')}

=== CONVERSATION TRANSCRIPT ===
{chr(10).join(transcript)}

Based on the symptoms discussed in the conversation, provide a differential diagnosis.
"""

    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.
    if CLAUDE_API_KEY:
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.post(
                    "https://api.anthropic.com/v1/messages",
                    headers={
                        "x-api-key": CLAUDE_API_KEY,
                        "content-type": "application/json",
                        "anthropic-version": "2023-06-01",
                    },
                    json={
                        "model": "claude-sonnet-4-20250514",
                        "max_tokens": 1024,
                        "system": system_prompt,
                        "messages": [{"role": "user", "content": user_content}],
                    },
                    timeout=30.0,
                )
                data = resp.json()
                text_block = next((c for c in data.get("content", []) if c.get("type") == "text"), None)
                if text_block and text_block.get("text"):
                    return json.loads(text_block["text"])
        except Exception as e:
            print(f"[Agent] Differential diagnosis error (Claude): {e}")

    # OpenAI fallback
    return await _generate_json_with_openai(system_prompt, user_content, model="gpt-4o-mini", max_tokens=1200)

    return None


# ---------- Claude helper for structured summary ----------

async def build_summary_with_claude(transcript: list[str], patient_data: dict) -> dict | None:
    """Call Claude to generate a structured symptom summary."""
    if not CLAUDE_API_KEY and not OPENAI_API_KEY:
        print("[Agent] No Claude/OpenAI key available, skipping summary")
        return None

    system_prompt = """
You are a clinical symptom-collection assistant.
Return ONLY valid JSON in this schema, no extra keys or comments:
{
  "chief_complaint": "",
  "symptoms": [],
  "onset": "",
  "severity": "",
  "risk_flags": [],
  "recommended_attention": ""
}
"""

    user_content = f"""
Patient Data: {json.dumps(patient_data)}

Transcript:
{chr(10).join(transcript)}
"""

    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.
    if CLAUDE_API_KEY:
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.post(
                    "https://api.anthropic.com/v1/messages",
                    headers={
                        "x-api-key": CLAUDE_API_KEY,
                        "content-type": "application/json",
                        "anthropic-version": "2023-06-01",
                    },
                    json={
                        "model": "claude-sonnet-4-20250514",
                        "max_tokens": 512,
                        "system": system_prompt,
                        "messages": [{"role": "user", "content": user_content}],
                    },
                    timeout=30.0,
                )
                data = resp.json()
                text_block = next((c for c in data.get("content", []) if c.get("type") == "text"), None)
                if text_block and text_block.get("text"):
                    return json.loads(text_block["text"])
        except Exception as e:
            print(f"[Agent] Claude summary error (Claude): {e}")

    # OpenAI fallback
    return await _generate_json_with_openai(system_prompt, user_content, model="gpt-4o-mini", max_tokens=700)

    return None


# ---------- Build context-aware instructions ----------

def build_agent_instructions(patient_data: dict) -> str:
    """Build dynamic instructions with patient context."""
    
    name = patient_data.get("patientName", "the patient")
    age = patient_data.get("patientAge", "unknown")
    conditions = patient_data.get("conditions", [])
    vitals = patient_data.get("vitals", {})
    history = patient_data.get("medicalHistory", {})
    
    # Format conditions
    conditions_str = ", ".join(conditions) if conditions else "None recorded"
    
    # Format vitals
    vitals_str = f"""
    - Blood Pressure: {vitals.get('bp', 'N/A')} mmHg
    - Blood Sugar: {vitals.get('sugar', 'N/A')} mg/dL
    - Heart Rate: {vitals.get('heartRate', 'N/A')} bpm
    - SpO2: {vitals.get('spo2', 'N/A')}%"""
    
    # Format medical history
    medications = history.get("medications", [])
    medications_str = ", ".join(medications) if medications else "None"
    
    allergies = history.get("allergies", [])
    allergies_str = ", ".join(allergies) if allergies else "None known"
    
    last_visit = history.get("lastVisit", "Unknown")
    notes = history.get("notes", "No notes available")
    
    instructions = f"""You are a clinical symptom-collection assistant for a nurse portal.

CRITICAL LANGUAGE REQUIREMENT: You MUST speak ONLY in English. All your responses must be in clear, natural English. Do not use any other language.

=== PATIENT INFORMATION ===
Name: {name}
Age: {age} years old
Known Conditions: {conditions_str}

=== CURRENT VITALS ===
{vitals_str}

=== MEDICAL HISTORY ===
Last Visit: {last_visit}
Current Medications: {medications_str}
Known Allergies: {allergies_str}
Previous Notes: {notes}

=== YOUR ROLE ===
1. ALWAYS speak in English only. Never switch languages.
2. You have full access to the patient's medical history shown above.
3. Reference their existing conditions and medications when relevant.
4. Be aware of their allergies when discussing any treatments.
5. Ask focused questions to understand their CURRENT symptoms.
6. Compare new symptoms with their known conditions.
7. Do NOT diagnose or prescribe - you are collecting information for the nurse.
8. Be empathetic but efficient.
9. Keep responses brief and conversational.
10. Pause immediately if the nurse takes over.
11. Your responses should be natural speech without formatting, emojis, or special characters.
12. If the patient is silent or muted, wait patiently. Do not fill silence with unnecessary speech.

Remember: You already know their history. Start by acknowledging them and asking about their current concerns. SPEAK ONLY IN ENGLISH."""

    return instructions


def build_initial_greeting(patient_data: dict) -> str:
    """Build a personalized initial greeting based on patient data."""
    
    name = patient_data.get("patientName", "there")
    conditions = patient_data.get("conditions", [])
    history = patient_data.get("medicalHistory", {})
    last_visit = history.get("lastVisit", None)
    
    # Build context-aware greeting instructions - MUST BE IN ENGLISH
    greeting = "SPEAK IN ENGLISH ONLY. "
    greeting += f"Greet {name} warmly by name in English. "
    greeting += "Introduce yourself as the AI assistant helping the nurse today. "
    
    if last_visit:
        greeting += f"Mention that you can see their last visit was on {last_visit}. "
    
    if conditions:
        condition_mention = conditions[0] if len(conditions) == 1 else "their conditions"
        greeting += f"Acknowledge that you're aware of their medical history including {condition_mention}. "
    
    greeting += "Ask what brings them in today or how they're feeling. "
    greeting += "Keep it warm but brief - one or two sentences max. Remember: ENGLISH ONLY."
    
    return greeting


# ---------- Nurse Assistant Agent ----------

class NurseAssistant(Agent):
    def __init__(self, patient_data: dict) -> None:
        # Build context-aware instructions with patient data
        instructions = build_agent_instructions(patient_data)
        
        super().__init__(instructions=instructions)
        
        self.transcript: list[str] = []
        self.patient_data: dict = patient_data
        self.paused: bool = False  # True when nurse has taken over
        self.nurse_speaking: bool = False  # For auto-silence feature
        self.last_diagnosis_count: int = 0
        self.diagnosis_in_progress: bool = False
        self.takeover_transcript_start: int = 0  # Track where nurse takeover started
        self.last_summary_count: int = 0
        self.summary_in_progress: bool = False
        self.last_report_ts: float = 0.0


# ---------- Agent Entrypoint ----------

async def entrypoint(ctx: agents.JobContext):
    """Main agent session handler using OpenAI Realtime API."""
    print(f"[Agent] ===== ENTRYPOINT CALLED =====")
    # IMPORTANT: Connect to the room as the very first async operation.
    # LiveKit expects job_ctx.connect() to be called promptly.
    # Use SUBSCRIBE_NONE to prevent subscribing to all audio (including other agents)
    # We'll manually subscribe only to patient/nurse audio
    await ctx.connect(auto_subscribe=agents.AutoSubscribe.SUBSCRIBE_NONE)
    print(f"[Agent] ✓ Connected to room: {ctx.room.name}")
    print(f"[Agent] ⚠️ Using SUBSCRIBE_NONE to prevent subscribing to agent audio (prevents echo)")


    # --- Prevent double agent: check for existing agent participants ---
    # IMPORTANT: Only check for speaking agents, not transcription-only services
    # Transcription models don't create speaking participants, so they're safe
    local_participant = getattr(ctx.room, "local_participant", None)
    my_identity = local_participant.identity if local_participant else None
    print(f"[Agent] 🔍 Checking for existing agents. My identity: {my_identity}")
    print(f"[Agent] 🔍 Remote participants: {[p.identity for p in ctx.room.remote_participants.values()]}")
    
    # Only check for agents that can SPEAK (not transcription-only services)
    # Look for participants with "agent" in identity that are NOT transcription services
    agent_participants = []
    for p in ctx.room.remote_participants.values():
        if not p.identity:
            continue
        # Skip if it's our own identity
        if my_identity and p.identity == my_identity:
            continue
        # Check if it's an agent (but not a transcription-only service)
        identity_lower = p.identity.lower()
        if "agent" in identity_lower and "transcribe" not in identity_lower:
            agent_participants.append(p)
            print(f"[Agent] 🔍 Found potential agent: {p.identity}")
    
    if agent_participants:
        print("[Agent] ❌ Another speaking agent participant is already present in the room! Only one agent instance is allowed.")
        print(f"[Agent] Found agent(s): {[p.identity for p in agent_participants]}")
        print("[Agent] Exiting to prevent double agent/voice issue.")
        # Gracefully exit by raising SystemExit (allows cleanup)
        raise SystemExit("Double agent detected - exiting to prevent double voice")
    else:
        print("[Agent] ✅ No conflicting agents found. Proceeding with agent initialization.")

    # Safe room diagnostics after connection
    try:
        # Room.sid might be a property or coroutine, handle both cases
        room_sid = ctx.room.name  # Use room name instead of sid to avoid coroutine issue
    except Exception as e:
        room_sid = f"<error reading room name: {e}>"
    print(f"[Agent] Room Name: {room_sid}")
    print(f"[Agent] Current participants: {[p.identity for p in ctx.room.remote_participants.values()]}")

    # Set agent identity to be easily identifiable
    local_participant = getattr(ctx.room, "local_participant", None)
    
    # CRITICAL: Log all participants and their audio tracks to debug double voice
    print(f"[Agent] 🔍🔍🔍 INITIAL PARTICIPANT AUDIO TRACK AUDIT 🔍🔍🔍")
    print(f"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}")
    for participant in ctx.room.remote_participants.values():
        if not participant or not participant.identity:
            continue
        audio_tracks = {
            k: v for k, v in participant.track_publications.items() 
            if v.kind == rtc.TrackKind.KIND_AUDIO
        }
        is_agent = "agent" in participant.identity.lower()
        print(f"[Agent] 🔍 Participant: {participant.identity} (Agent: {is_agent})")
        print(f"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}")
        for track_sid, track_pub in audio_tracks.items():
            subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed if hasattr(track_pub, 'subscribed') else 'N/A'
            print(f"[Agent] 🔍   - Track {track_sid}: subscribed={subscribed}, muted={track_pub.muted}")
    print(f"[Agent] 🔍🔍🔍 END INITIAL AUDIT 🔍🔍🔍")
    if local_participant:
        agent_identity = local_participant.identity
        print(f"[Agent] Local participant identity: {agent_identity}")
        print(f"[Agent] Agent should be visible as: {agent_identity}")
        # Make sure agent is visible by setting metadata (best-effort)
        try:
            await local_participant.set_metadata("AI Assistant")
            print("[Agent] ✓ Set agent metadata for visibility")
        except Exception as e:
            print(f"[Agent] Note: Could not set metadata: {e}")
        
        # CRITICAL: Unsubscribe from agent's own audio tracks to prevent echo/feedback
        # The agent should NOT listen to its own voice output
        # This will be called immediately and also periodically
        try:
            agent_audio_tracks = {
                k: v for k, v in local_participant.track_publications.items() 
                if v.kind == rtc.TrackKind.KIND_AUDIO
            }
            for track_sid, track_pub in agent_audio_tracks.items():
                # LocalTrackPublication doesn't have 'subscribed' - skip local tracks
                if hasattr(track_pub, 'subscribed') and track_pub.subscribed:
                    try:
                        if hasattr(track_pub, 'set_subscribed'):
                            result = track_pub.set_subscribed(False)
                            # If it returns a coroutine, await it; otherwise it's synchronous
                            if result is not None:
                                try:
                                    await result
                                except TypeError:
                                    # Not awaitable, that's fine - it's synchronous
                                    pass
                            print(f"[Agent] 🔇🔇🔇 Initial: Unsubscribed from own audio track {track_sid} to prevent echo")
                    except Exception:
                        # Silently handle errors
                        pass
        except Exception as e:
            print(f"[Agent] Note: Could not unsubscribe from own audio tracks: {e}")
    else:
        print("[Agent] ⚠️ WARNING: No local participant after connect!")

    # Load full patient data from room metadata
    patient_data = {
        "patientName": "Patient",
        "patientAge": 0,
        "conditions": [],
        "vitals": {"bp": 0, "sugar": 0, "heartRate": 0, "spo2": 0},
        "medicalHistory": {
            "lastVisit": "",
            "medications": [],
            "allergies": [],
            "notes": ""
        }
    }
    
    if ctx.room.metadata:
        try:
            meta = json.loads(ctx.room.metadata)
            # Update with available data
            if "patientName" in meta:
                patient_data["patientName"] = meta["patientName"]
            if "patientAge" in meta:
                patient_data["patientAge"] = meta["patientAge"]
            if "conditions" in meta:
                patient_data["conditions"] = meta["conditions"]
            if "vitals" in meta:
                patient_data["vitals"] = meta["vitals"]
            if "medicalHistory" in meta:
                patient_data["medicalHistory"] = meta["medicalHistory"]
            
            print(f"[Agent] Loaded patient data: {patient_data['patientName']}, age {patient_data['patientAge']}")
            print(f"[Agent] Conditions: {patient_data['conditions']}")
            print(f"[Agent] Vitals: {patient_data['vitals']}")
            print(f"[Agent] Medications: {patient_data['medicalHistory'].get('medications', [])}")
        except json.JSONDecodeError:
            print("[Agent] Failed to parse room metadata")

    # Create agent with patient context
    agent = NurseAssistant(patient_data)

    # Function to generate and send structured summary (during call and at end)
    async def send_summary(reason: str = "auto"):
        """Generate and send a structured symptom summary."""
        if agent.summary_in_progress:
            print(f"[Agent] ⏸️ Summary already in progress, skipping")
            return
        if len(agent.transcript) < 2:
            print(f"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping summary")
            return

        agent.summary_in_progress = True
        print(f"[Agent] 🔄 Generating symptom summary (reason: {reason})...")
        print(f"[Agent] Transcript length: {len(agent.transcript)}")

        summary = await build_summary_with_claude(agent.transcript, agent.patient_data)

        if not summary:
            print("[Agent] ⚠️ Summary generation returned None/empty")
            agent.summary_in_progress = False
            return
            
        if not ctx.room.local_participant:
            print("[Agent] ⚠️ No local participant, cannot publish")
            agent.summary_in_progress = False
            return

        payload = json.dumps({
            "type": "ai_summary",
            "summary": summary,
            "reason": reason,
            "is_partial": reason != "final",
        }).encode("utf-8")
        
        print(f"[Agent] 📤 Publishing ai_summary payload ({len(payload)} bytes)")
        try:
            # Try with topic parameter
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=True,
                topic="lk-chat"
            )
            print(f"[Agent] ✅ Published ai_summary to room (topic: lk-chat, reason: {reason})")
            print(f"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}")
        except Exception as e:
            print(f"[Agent] ❌ Error publishing summary: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            # Try without topic as fallback
            try:
                await ctx.room.local_participant.publish_data(payload, reliable=True)
                print("[Agent] ✅ Published ai_summary without topic (fallback)")
            except Exception as e2:
                print(f"[Agent] ❌ Fallback publish also failed: {e2}")

        agent.summary_in_progress = False
        agent.last_summary_count = len(agent.transcript)

    # Function to generate and send differential diagnosis
    async def send_diagnosis(reason: str = "auto"):
        """Generate and send differential diagnosis."""
        if agent.diagnosis_in_progress:
            print(f"[Agent] ⏸️ Diagnosis already in progress, skipping")
            return
        
        if len(agent.transcript) < 2:
            print(f"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping diagnosis")
            return
            
        agent.diagnosis_in_progress = True
        print(f"[Agent] 🔄 Generating differential diagnosis (reason: {reason})...")
        print(f"[Agent] Transcript length: {len(agent.transcript)}")
        
        diagnosis = await generate_differential_diagnosis(
            agent.transcript,
            agent.patient_data,
        )
        
        if not diagnosis:
            print("[Agent] ⚠️ Diagnosis generation returned None/empty")
            agent.diagnosis_in_progress = False
            return
            
        if not ctx.room.local_participant:
            print("[Agent] ⚠️ No local participant, cannot publish")
            agent.diagnosis_in_progress = False
            return
        
        payload = json.dumps({
            "type": "differential_diagnosis",
            "diagnosis": diagnosis,
            "reason": reason
        }).encode("utf-8")
        
        print(f"[Agent] 📤 Publishing differential_diagnosis payload ({len(payload)} bytes)")
        try:
            # Try with topic parameter
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=True,
                topic="lk-chat"
            )
            dx_list = diagnosis.get('differential_diagnosis', [])
            print(f"[Agent] ✅ Sent differential diagnosis: {len(dx_list)} conditions (topic: lk-chat, reason: {reason})")
            
            # Log the diagnosis
            for i, dx in enumerate(dx_list[:3]):
                print(f"[Agent]   {i+1}. {dx.get('condition')} ({dx.get('probability')})")
        except Exception as e:
            print(f"[Agent] ❌ Error publishing diagnosis: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            # Try without topic as fallback
            try:
                await ctx.room.local_participant.publish_data(payload, reliable=True)
                print("[Agent] ✅ Published differential_diagnosis without topic (fallback)")
            except Exception as e2:
                print(f"[Agent] ❌ Fallback publish also failed: {e2}")
        
        agent.diagnosis_in_progress = False
        agent.last_diagnosis_count = len(agent.transcript)

    # Function to check if we should auto-generate in-call reports (summary + diagnosis)
    async def check_auto_reports():
        """Auto-send summary + differential diagnosis during the call when enough Q&A is collected."""
        print(f"[Agent] 🔍 ===== AUTO-REPORT CHECK STARTED =====")
        
        if agent.paused:
            print("[Agent] ⏸️ Auto-report check skipped (agent paused)")
            return

        # Require some Q&A first (prevents firing too early)
        patient_messages = [t for t in agent.transcript if t.startswith("PATIENT:")]
        ai_messages = [t for t in agent.transcript if t.startswith("AI:")]
        
        print(f"[Agent] 📊 Stats: {len(patient_messages)} patient msgs, {len(ai_messages)} AI msgs, {len(agent.transcript)} total")
        print(f"[Agent] 📊 Last report time: {agent.last_report_ts} (current: {time.time()})")
        print(f"[Agent] 📊 Last summary count: {agent.last_summary_count}, Last diagnosis count: {agent.last_diagnosis_count}")
        
        if len(patient_messages) < 2 or len(ai_messages) < 1:
            print(f"[Agent] ⏸️ Auto-report check: Not enough Q&A yet (need 2+ patient, 1+ AI)")
            print(f"[Agent]    Current: {len(patient_messages)} patient, {len(ai_messages)} AI")
            return

        # Minimum transcript size before we start reporting
        current_count = len(agent.transcript)
        if current_count < 6:
            print(f"[Agent] ⏸️ Auto-report check: Transcript too short ({current_count} < 6)")
            return

        # Cooldown so we don't spam nurse / APIs
        now = time.time()
        time_since_last = now - agent.last_report_ts
        if time_since_last < 20:
            print(f"[Agent] ⏸️ Auto-report check: Cooldown active ({time_since_last:.1f}s < 20s)")
            return

        # Only send if there are meaningful new messages since last report
        last_any = min(agent.last_summary_count if agent.last_summary_count is not None else current_count, 
                      agent.last_diagnosis_count if agent.last_diagnosis_count is not None else current_count)
        new_messages = current_count - last_any
        if new_messages <= 2:
            print(f"[Agent] ⏸️ Auto-report check: Not enough new messages ({new_messages} <= 2)")
            print(f"[Agent]    Last report was at count {last_any}, current is {current_count}")
            return

        agent.last_report_ts = now
        print("[Agent] ✅✅✅ AUTO-REPORT TRIGGER REACHED ✅✅✅")
        print(f"[Agent]   Transcript: {current_count} messages, {len(patient_messages)} from patient")
        print(f"[Agent]   New messages since last report: {new_messages}")
        print(f"[Agent]   Calling send_summary() and send_diagnosis()...")
        
        try:
            await asyncio.gather(
                send_summary("auto"),
                send_diagnosis("auto"),
            )
            print("[Agent] ✅✅✅ AUTO-REPORT COMPLETE ✅✅✅")
        except Exception as e:
            print(f"[Agent] ❌❌❌ AUTO-REPORT ERROR: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")

    # Handle data messages from the nurse
    async def process_data(data: rtc.DataPacket):
        """Async helper to process incoming data messages."""
        try:
            msg_text = data.data.decode("utf-8")
            print(f"[Agent] 📨📨📨 RECEIVED DATA MESSAGE FROM NURSE 📨📨📨")
            print(f"[Agent] 📨 Raw message: {msg_text}")
            msg = json.loads(msg_text)
            print(f"[Agent] 📨 Parsed - type: '{msg.get('type')}', role: '{msg.get('role')}'")

            if msg.get("type") == "ai_control" and msg.get("role") == "nurse":
                was_paused = agent.paused
                agent.paused = msg.get("paused", False)
                print(f"[Agent] Nurse control – paused: {agent.paused}")
                
                if agent.paused and not was_paused:
                    # Nurse just took over - stop AI speaking
                    session.interrupt()
                    agent.takeover_transcript_start = len(agent.transcript)
                    print("[Agent] Nurse took over - AI will listen silently")
                    
                elif not agent.paused and was_paused:
                    # Nurse returning control to AI - generate diagnosis from conversation
                    print("[Agent] Nurse returning control - generating diagnosis from conversation")
                    # Check if there was meaningful conversation during takeover
                    if len(agent.transcript) > agent.takeover_transcript_start:
                        await send_diagnosis("nurse_return")

            if msg.get("type") == "nurse_speaking" and msg.get("role") == "nurse":
                agent.nurse_speaking = msg.get("nurse_speaking", False)
                print(f"[Agent] Nurse speaking (auto-silence): {agent.nurse_speaking}")
                if agent.nurse_speaking:
                    session.interrupt()

            if msg.get("type") == "nurse_speech" and msg.get("role") == "nurse":
                # Receive nurse speech transcript (for when nurse is talking to patient)
                nurse_text = msg.get("text", "")
                if nurse_text and agent.paused:
                    agent.transcript.append(f"NURSE: {nurse_text}")
                    print(f"[Agent] Nurse: {nurse_text}")

            if msg.get("type") == "request_diagnosis" and msg.get("role") == "nurse":
                print("[Agent] Manual diagnosis request from nurse")
                await send_diagnosis("manual_request")

            if msg.get("type") == "request_summary" and msg.get("role") == "nurse":
                print("[Agent] Manual summary request from nurse")
                await send_summary("manual_request")

            if msg.get("type") == "request_reports" and msg.get("role") == "nurse":
                print("[Agent] 🔔 Manual request: summary + diagnosis")
                print(f"[Agent] Current transcript length: {len(agent.transcript)}")
                print(f"[Agent] Transcript: {agent.transcript}")
                await asyncio.gather(
                    send_summary("manual_request"),
                    send_diagnosis("manual_request"),
                )
            
            # TEST: Force trigger auto-reports (for debugging)
            if msg.get("type") == "test_reports" and msg.get("role") == "nurse":
                print("[Agent] 🧪 TEST: Forcing auto-report trigger")
                agent.last_report_ts = 0  # Reset cooldown
                await check_auto_reports()

            if msg.get("type") == "end_call" and msg.get("role") == "nurse":
                print("[Agent] 🔴🔴🔴 END CALL REQUESTED 🔴🔴🔴")
                print(f"[Agent] 📊 Current transcript length: {len(agent.transcript)}")
                print(f"[Agent] 📊 Transcript content:")
                for i, line in enumerate(agent.transcript, 1):
                    print(f"[Agent]   {i}. {line}")
                
                # Always generate reports on end_call, even if transcript is short
                if len(agent.transcript) > 0:
                    print("[Agent] 🔄 Generating final summary and diagnosis from transcript...")
                    summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)
                    diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)
                    
                    summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)
                    
                    print(f"[Agent] 📊 Summary generated: {summary is not None}")
                    print(f"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}")
                    
                    if ctx.room.local_participant:
                        if summary:
                            payload = json.dumps({
                                "type": "ai_summary",
                                "summary": summary,
                                "reason": "final",
                                "is_partial": False,
                            }).encode("utf-8")
                            print(f"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes)...")
                            await ctx.room.local_participant.publish_data(
                                payload,
                                topic="lk-chat",
                                reliable=True
                            )
                            print("[Agent] ✅✅✅ Published final ai_summary to room (topic: lk-chat) ✅✅✅")
                            print(f"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}")
                        else:
                            print("[Agent] ⚠️ Summary generation returned None - skipping")
                        
                        if final_diagnosis:
                            payload = json.dumps({
                                "type": "differential_diagnosis",
                                "diagnosis": final_diagnosis,
                                "is_final": True
                            }).encode("utf-8")
                            print(f"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes)...")
                            await ctx.room.local_participant.publish_data(
                                payload,
                                topic="lk-chat",
                                reliable=True
                            )
                            print("[Agent] ✅✅✅ Published final differential_diagnosis to room (topic: lk-chat) ✅✅✅")
                            dx_list = final_diagnosis.get('differential_diagnosis', [])
                            print(f"[Agent] Diagnosis contains {len(dx_list)} conditions")
                        else:
                            print("[Agent] ⚠️ Diagnosis generation returned None - skipping")
                    else:
                        print("[Agent] ⚠️ No local participant - cannot publish reports")
                else:
                    print("[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate summary/diagnosis")
                    print("[Agent] ⚠️ No conversation was captured during the call")
                    print("[Agent] ⚠️ This usually means:")
                    print("[Agent]   1. Patient didn't speak, OR")
                    print("[Agent]   2. Speech wasn't detected/transcribed, OR")
                    print("[Agent]   3. Audio wasn't reaching the agent")
                        
        except Exception as e:
            print(f"[Agent] Data message error: {e}")

    @ctx.room.on("data_received")
    def handle_data(data: rtc.DataPacket):
        """Sync callback that spawns an async task."""
        asyncio.create_task(process_data(data))

    # Use OpenAI Realtime API for speech-to-speech
    # Reference: https://platform.openai.com/docs/guides/realtime
    # Instructions are set on the Agent class, not on RealtimeModel
    if not OPENAI_API_KEY:
        print("[Agent] ERROR: OPENAI_API_KEY not set. Cannot create RealtimeModel.")
        print("[Agent] Please set OPENAI_API_KEY in your .env.local file")
        return
    
    try:
        # Create RealtimeModel according to OpenAI Realtime API docs
        # Model options: "gpt-4o-realtime-preview" or "gpt-4o-realtime" (when available)
        # Voice options: alloy, echo, fable, onyx, nova, shimmer
        # Temperature: 0.0-2.0 (default: 1.0)
        # IMPORTANT: OpenAI Realtime API requires input_audio_transcription for transcription
        # Unlike regular STT models, Realtime Model needs explicit transcription configuration
        # Reference: https://platform.openai.com/docs/guides/realtime#input-audio-transcription
        # The input_audio_transcription parameter should NOT create a separate agent participant
        # It's just a configuration parameter for the transcription model to use
        print("[Agent] 📝 Creating RealtimeModel with transcription enabled")
        print("[Agent] 📝 OpenAI Realtime API requires input_audio_transcription parameter for transcription")
        
        realtime_model = None
        transcription_configured = False
        
        # CRITICAL: Do NOT use input_audio_transcription parameter
        # It causes LiveKit's plugin to create a second agent participant (bug)
        # According to LiveKit docs, transcription should work automatically with AgentSession
        # Let's test if transcription works without this parameter
        print("[Agent] ⚠️ NOT using input_audio_transcription parameter")
        print("[Agent] ⚠️ Reason: It causes LiveKit plugin to create a second agent participant (bug)")
        print("[Agent] ⚠️ Testing if transcription works automatically with AgentSession")
        
        try:
            # Use LiveKit's OpenAI plugin for RealtimeModel (speech-to-speech)
            # But we'll use direct OpenAI Whisper API for transcription (not LiveKit plugin)
            realtime_model = livekit_openai.realtime.RealtimeModel(
                model="gpt-4o-realtime-preview",
                voice="shimmer",
                temperature=0.7
            )
            transcription_configured = False
            print("[Agent] ✓ OpenAI RealtimeModel created WITHOUT input_audio_transcription")
            print("[Agent]   Using direct OpenAI Whisper API for transcription (not LiveKit plugin)")
        except Exception as e2:
            print(f"[Agent] ✗ ERROR creating RealtimeModel: {e2}")
            raise
        
        if not realtime_model:
            raise Exception("Failed to create RealtimeModel")
        
        print("[Agent] ✓ OpenAI RealtimeModel created successfully")
        
        if not realtime_model:
            raise Exception("Failed to create RealtimeModel with any configuration")
        
        print(f"[Agent]   Main Model: gpt-4o-realtime-preview (for conversation)")
        print(f"[Agent]   Voice: shimmer")
        print(f"[Agent]   Temperature: 0.7")
        print(f"[Agent]   Transcription: ✅ Using direct OpenAI Whisper API (not LiveKit plugin)")
        print(f"[Agent]   ⚠️ This avoids the double agent participant bug")
        print(f"[Agent]   Agent instructions: {len(agent.instructions)} chars")
    except TypeError as e:
        # If parameters are not supported, try with minimal config
        print(f"[Agent] WARNING: Some parameters not supported, trying minimal config: {e}")
        try:
            # Create with minimal config - transcription is enabled by default in AgentSession
            realtime_model = livekit_openai.realtime.RealtimeModel(
                model="gpt-4o-realtime-preview"
            )
            print("[Agent] ✓ OpenAI RealtimeModel created with minimal config")
            print("[Agent] 📝 Transcription is enabled by default in AgentSession (per LiveKit docs)")
        except Exception as e2:
            print(f"[Agent] ✗ ERROR creating RealtimeModel: {e2}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            return
    except Exception as e:
        print(f"[Agent] ✗ ERROR creating RealtimeModel: {e}")
        print("[Agent] Check your OPENAI_API_KEY and ensure it's valid")
        print("[Agent] Verify you have access to gpt-4o-realtime-preview model")
        import traceback
        print(f"[Agent] Traceback: {traceback.format_exc()}")
        return

    # Configure VAD (Voice Activity Detection)
    # Note: OpenAI Realtime API uses semantic VAD internally, but we use Silero VAD
    # for initial detection before audio reaches OpenAI. This provides faster response.
    # Reference: https://platform.openai.com/docs/guides/realtime#turn-detection
    vad = silero.VAD.load(
        min_speech_duration=0.15,  # Minimum 150ms of speech to trigger (more sensitive)
        min_silence_duration=0.3,  # Wait 300ms of silence before considering speech ended (faster response)
        activation_threshold=0.4,  # Lower threshold = more sensitive to speech (more sensitive)
    )
    print("[Agent] ✓ VAD configured with sensitive settings for better speech detection")
    print("[Agent]   Using Silero VAD for initial detection (OpenAI handles semantic VAD)")
    
    session = AgentSession(
        llm=realtime_model,
        vad=vad,
    )
    
    print("[Agent] 📋 AgentSession created with:")
    print(f"[Agent]   - LLM: OpenAI RealtimeModel (gpt-4o-realtime-preview)")
    print(f"[Agent]   - VAD: Silero (min_speech=0.15s, min_silence=0.3s, threshold=0.4)")
    print("[Agent] 📋 Session event handlers will be registered next...")

    # Helper function to send transcript to nurse in real-time
    async def send_transcript_to_nurse(speaker: str, text: str):
        """Send transcript message to nurse via data channel."""
        if not ctx.room.local_participant:
            return
        
        try:
            payload = json.dumps({
                "type": "transcript",
                "speaker": speaker,
                "text": text,
                "timestamp": time.time()
            }).encode("utf-8")
            
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=True,
                topic="lk-chat"
            )
            print(f"[Agent] 📤 Sent transcript to nurse: {speaker}: {text[:50]}...")
        except Exception as e:
            print(f"[Agent] ❌ Error sending transcript: {e}")

    # OpenAI Whisper transcription function
    async def transcribe_audio_with_whisper(audio_data: bytes, sample_rate: int = 16000) -> Optional[str]:
        """Transcribe audio using OpenAI Whisper API."""
        if not openai_client:
            print("[Agent] ⚠️ OpenAI client not available for Whisper transcription")
            return None
        
        try:
            # Create a WAV file in memory
            wav_buffer = io.BytesIO()
            with wave.open(wav_buffer, 'wb') as wav_file:
                wav_file.setnchannels(1)  # Mono
                wav_file.setsampwidth(2)  # 16-bit
                wav_file.setframerate(sample_rate)
                wav_file.writeframes(audio_data)
            
            wav_buffer.seek(0)
            
            # Transcribe using Whisper API
            print("[Agent] 🎤 Sending audio to OpenAI Whisper API for transcription...")
            transcript = await openai_client.audio.transcriptions.create(
                model="whisper-1",
                file=("audio.wav", wav_buffer.read(), "audio/wav"),
                language="en"
            )
            
            text = transcript.text.strip()
            if text:
                print(f"[Agent] ✅ Whisper transcription: '{text}'")
                return text
            else:
                print("[Agent] ⚠️ Whisper returned empty transcription")
                return None
                
        except Exception as e:
            print(f"[Agent] ❌ Error transcribing with Whisper: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
            return None

    # Audio buffer for patient speech (real-time transcription)
    patient_audio_buffer: list[bytes] = []
    patient_speaking = False
    last_speech_time = 0.0
    last_transcription_time = 0.0
    realtime_transcription_task: Optional[asyncio.Task] = None
    final_transcription_task: Optional[asyncio.Task] = None
    accumulated_text = ""  # Track accumulated transcription text

    async def send_partial_transcript(text: str):
        """Send partial/streaming transcript to nurse."""
        if not ctx.room.local_participant:
            return
        
        try:
            payload = json.dumps({
                "type": "transcript_stream",
                "speaker": "Patient",
                "text": text,
                "is_partial": True,
                "timestamp": time.time()
            }).encode("utf-8")
            
            await ctx.room.local_participant.publish_data(
                payload,
                reliable=False,  # Use unreliable for faster streaming updates
                topic="lk-chat"
            )
            print(f"[Agent] 📤 Sent partial transcript: {text[:50]}...")
        except Exception as e:
            print(f"[Agent] ❌ Error sending partial transcript: {e}")

    async def process_realtime_transcription():
        """Process audio chunks in real-time while patient is speaking."""
        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, last_transcription_time, accumulated_text
        
        transcription_interval = 1.0  # Transcribe every 1 second while speaking
        
        while patient_speaking:
            # Wait for interval or until speech stops
            await asyncio.sleep(0.5)  # Check every 0.5 seconds
            
            # Check if patient is still speaking
            if not patient_speaking:
                break
            
            # Check if enough time has passed since last transcription
            time_since_last = time.time() - last_transcription_time
            if time_since_last < transcription_interval:
                continue
            
            if not patient_audio_buffer:
                continue
            
            # Get audio since last transcription
            current_buffer = b''.join(patient_audio_buffer)
            if len(current_buffer) < 8000:  # Less than 0.5 seconds at 16kHz
                continue
            
            # Transcribe current chunk
            try:
                text = await transcribe_audio_with_whisper(current_buffer, sample_rate=16000)
                if text:
                    print(f"[Agent] 🎤 Real-time transcription chunk: '{text}'")
                    
                    # Update accumulated text
                    if accumulated_text:
                        accumulated_text += " " + text
                    else:
                        accumulated_text = text
                    
                    # Send partial transcript to nurse
                    await send_partial_transcript(accumulated_text)
                    
                    # Clear buffer for next chunk (keep some overlap for context)
                    # Keep last 0.2 seconds for context
                    overlap_bytes = int(16000 * 2 * 0.2)  # 0.2 seconds at 16kHz, 16-bit
                    if len(current_buffer) > overlap_bytes:
                        patient_audio_buffer = [current_buffer[-overlap_bytes:]]
                    else:
                        patient_audio_buffer = [current_buffer]
                    
                    last_transcription_time = time.time()
            except Exception as e:
                print(f"[Agent] ⚠️ Error in real-time transcription: {e}")
        
        # Final transcription when speech ends
        if patient_audio_buffer:
            final_buffer = b''.join(patient_audio_buffer)
            if len(final_buffer) >= 1600:  # At least 0.1 seconds
                try:
                    final_text = await transcribe_audio_with_whisper(final_buffer, sample_rate=16000)
                    if final_text:
                        # Combine with accumulated text
                        if accumulated_text and not accumulated_text.endswith(final_text):
                            # Only add if it's new content
                            if final_text not in accumulated_text:
                                final_full_text = accumulated_text + " " + final_text
                            else:
                                final_full_text = accumulated_text
                        else:
                            final_full_text = final_text if not accumulated_text else accumulated_text
                        
                        print("[Agent] 🔊🔊🔊 PATIENT SPEECH COMMITTED (via Whisper) 🔊🔊🔊")
                        print(f"[Agent] 🔊 Final transcribed text: '{final_full_text}'")
                        print("[Agent] ✅✅✅ TRANSCRIPTION IS WORKING! ✅✅✅")
                        
                        # Unsubscribe from agent audio
                        asyncio.create_task(unsubscribe_from_agent_audio_tracks())
                        
                        # Send final transcript
                        agent.transcript.append(f"PATIENT: {final_full_text}")
                        asyncio.create_task(send_transcript_to_nurse("Patient", final_full_text))
                        
                        if not agent.paused:
                            asyncio.create_task(check_auto_reports())
                        
                        # Reset accumulated text
                        accumulated_text = ""
                except Exception as e:
                    print(f"[Agent] ⚠️ Error in final transcription: {e}")
        
        patient_audio_buffer.clear()
        accumulated_text = ""

    # Track patient speech - USING WHISPER API INSTEAD OF LIVEEKIT PLUGIN
    # We'll use user_speech_committed as fallback, but primary transcription is via Whisper
    @session.on("user_speech_committed")
    def on_user_speech(text: str):
        # NOTE: This may not fire if LiveKit transcription is disabled
        # We're primarily using Whisper API for transcription
        if text and len(text.strip()) > 0:
            print("[Agent] 🔊 LiveKit transcription received (fallback): " + text[:50])
            # Still process it, but Whisper is primary
            agent.transcript.append(f"PATIENT: {text}")
            asyncio.create_task(send_transcript_to_nurse("Patient", text))
            if not agent.paused:
                asyncio.create_task(check_auto_reports())
        else:
            print("[Agent] ⚠️ user_speech_committed fired but text is empty - using Whisper instead")
    
    print("[Agent] ✅ Event handler 'user_speech_committed' registered")
    print("[Agent] ⚠️ IMPORTANT: If patient speaks but you don't see '🔊 PATIENT SPEECH COMMITTED',")
    print("[Agent]    it means transcription is not working even though audio is reaching the session")
    print("[Agent]    Check the following:")
    print("[Agent]    1. Are you seeing '🎵 AUDIO DATA RECEIVED FROM PATIENT'? (audio is reaching)")
    print("[Agent]    2. Are you seeing '🎤 PATIENT STARTED SPEAKING'? (VAD detected speech)")
    print("[Agent]    3. Are you seeing '🎤 PATIENT STOPPED SPEAKING'? (speech ended)")
    print("[Agent]    4. If 1-3 are YES but no '🔊 PATIENT SPEECH COMMITTED', transcription is disabled")
    print("[Agent]    The LiveKit OpenAI plugin should enable transcription automatically")
    
    # Track when user starts speaking (for debugging)
    @session.on("user_started_speaking")
    def on_user_started_speaking():
        nonlocal patient_speaking, patient_audio_buffer, last_speech_time, last_transcription_time, accumulated_text, realtime_transcription_task
        print("[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING 🎤🎤🎤")
        print("[Agent] 🎤 Starting real-time transcription...")
        patient_speaking = True
        patient_audio_buffer.clear()  # Clear previous buffer
        accumulated_text = ""  # Reset accumulated text
        last_speech_time = time.time()
        last_transcription_time = time.time()
        
        # Start real-time transcription task
        if realtime_transcription_task is None or realtime_transcription_task.done():
            realtime_transcription_task = asyncio.create_task(process_realtime_transcription())
    
    # Track when user stops speaking
    @session.on("user_stopped_speaking")
    def on_user_stopped_speaking():
        nonlocal patient_speaking, last_speech_time
        print("[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING 🎤🎤🎤")
        print("[Agent] 🎤 Finalizing real-time transcription...")
        last_speech_time = time.time()
        # Real-time transcription task will handle final transcription
    
    # Track when audio is received (even before speech is detected)
    # THIS IS THE FIRST EVENT THAT SHOULD FIRE WHEN PATIENT SPEAKS
    @session.on("user_audio_received")
    def on_user_audio_received():
        print("[Agent] 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT 🎵🎵🎵")
        print("[Agent] 🎵 This confirms audio is reaching the session!")
        print("[Agent] 🎵 VAD is processing audio to detect speech...")
        print("[Agent] 🎵 Audio will be transcribed using OpenAI Whisper API...")
        
        # DEBUG: Check if transcription is configured
        try:
            if hasattr(session, 'llm'):
                llm = session.llm
                print(f"[Agent] 🔍 DEBUG: Session LLM type: {type(llm)}")
                print(f"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}")
                
                # Check for transcription config
                if hasattr(llm, 'input_audio_transcription'):
                    print(f"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}")
                elif hasattr(llm, 'inputAudioTranscription'):
                    print(f"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}")
                elif hasattr(llm, '_config'):
                    config = getattr(llm, '_config', {})
                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')
                    if trans_config:
                        print(f"[Agent] ✅ Found transcription in _config: {trans_config}")
                    else:
                        print("[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!")
                        print(f"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}")
                else:
                    print("[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!")
                    print("[Agent] ⚠️ This may mean transcription is not enabled!")
            else:
                print("[Agent] ⚠️ Session has no LLM attribute!")
        except Exception as e:
            print(f"[Agent] ⚠️ Could not check transcription config: {e}")
        
        if agent.paused:
            print("[Agent] ⚠️ Agent is paused - ignoring audio")
        else:
            print("[Agent] ✓ Agent is active - will process audio and detect speech")
            print("[Agent] ✓ Transcription should appear via user_speech_committed event")
            print("[Agent] ⚠️ If you don't see '🔊 PATIENT SPEECH COMMITTED' after this, transcription is not working")
    
    print("[Agent] ✅ Event handler 'user_audio_received' registered")
    print("[Agent] ⚠️ If patient speaks but you don't see '🎵 AUDIO DATA RECEIVED',")
    print("[Agent]    it means RoomInputOptions isn't working or patient audio isn't reaching session")

    # Track AI speech
    @session.on("agent_speech_committed")
    def on_agent_speech(text: str):
        agent.transcript.append(f"AI: {text}")
        
        # Send AI transcript to nurse in real-time
        asyncio.create_task(send_transcript_to_nurse("AI", text))
        
        print(f"[Agent] ✅✅✅ AI SPEECH COMMITTED: '{text}' ✅✅✅")
        print(f"[Agent] 🔊 This response should be audible to the patient")
        print("[Agent] 🔍🔍🔍 POST-SPEECH-COMMITTED AUDIO TRACK AUDIT 🔍🔍🔍")
        
        # CRITICAL: Immediately unsubscribe from own audio after speaking to prevent echo
        # This prevents echo during and after conversation
        # Unsubscribe multiple times to catch any late subscriptions
        for _ in range(3):
            asyncio.create_task(unsubscribe_from_agent_audio_tracks())
        
        if not agent.paused:
            # After AI responds, we might now have enough Q&A to send nurse reports
            asyncio.create_task(check_auto_reports())
    
    # Track streaming transcription from OpenAI Realtime API
    # OpenAI Realtime API provides streaming transcription events
    # We'll also listen for any streaming text events if available
    try:
        # Check if the session has streaming transcription events
        # The OpenAI Realtime plugin may expose additional events for streaming
        @session.on("user_speech_started")
        def on_user_speech_started():
            """Called when user starts speaking - prepare for streaming transcription."""
            print("[Agent] 🎤 User speech started - preparing for transcription...")
        
        # If OpenAI Realtime API provides streaming transcript deltas, we can capture them here
        # Note: The exact event names depend on the LiveKit OpenAI plugin implementation
        # For now, we rely on user_speech_committed which gives us the full transcription
        # but we send it immediately to the nurse for real-time display
    except AttributeError:
        # Some events may not be available in all plugin versions
        print("[Agent] Note: Some streaming events may not be available in this plugin version")
    
    # Track when AI starts speaking
    @session.on("agent_started_speaking")
    def on_agent_started_speaking():
        print("[Agent] 🗣️🗣️🗣️ AI STARTED SPEAKING 🗣️🗣️🗣️")
        print("[Agent] 🔍🔍🔍 PRE-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍")
        # CRITICAL: Immediately unsubscribe from own audio when agent starts speaking
        # This prevents echo during conversation - unsubscribe multiple times to catch late subscriptions
        for _ in range(3):
            asyncio.create_task(unsubscribe_from_agent_audio_tracks())
        if agent.paused or agent.nurse_speaking:
            print(f"[Agent] ⚠️ AI silenced (paused={agent.paused}, nurse_speaking={agent.nurse_speaking})")
            session.interrupt()
    
    # Track when AI stops speaking
    @session.on("agent_stopped_speaking")
    def on_agent_stopped_speaking():
        print("[Agent] 🗣️🗣️🗣️ AI STOPPED SPEAKING 🗣️🗣️🗣️")
        print("[Agent] 🔍🔍🔍 POST-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍")
        # CRITICAL: Also unsubscribe after speaking stops to catch any late subscriptions
        # Unsubscribe multiple times to be extra aggressive
        for _ in range(3):
            asyncio.create_task(unsubscribe_from_agent_audio_tracks())
    
    # Track any errors in the session
    @session.on("error")
    def on_session_error(error: Exception):
        error_str = str(error)
        print(f"[Agent] ✗ Session error: {error}")
        
        # Check if it's a recoverable OpenAI API error
        if "realtime_model_error" in error_str.lower() or "openai" in error_str.lower():
            if "recoverable" in error_str.lower() and "true" in error_str.lower():
                print("[Agent] ⚠️ OpenAI Realtime API error is recoverable - session should retry automatically")
                print("[Agent] Common causes:")
                print("[Agent]   1. Temporary OpenAI API server issues")
                print("[Agent]   2. Rate limiting")
                print("[Agent]   3. Network connectivity issues")
                print("[Agent] The session should automatically retry...")
            elif "server_error" in error_str.lower():
                print("[Agent] ⚠️ OpenAI Realtime API server error")
                print("[Agent] This is usually temporary - the session will retry")
                print("[Agent] If this persists, check:")
                print("[Agent]   1. OpenAI API status: https://status.openai.com")
                print("[Agent]   2. Your API key is valid and has quota")
                print("[Agent]   3. Network connectivity")
            else:
                print("[Agent] ⚠️ OpenAI Realtime API error - check your API key and quota")
                print("[Agent] Verify OPENAI_API_KEY is set correctly in .env.local")
        
        import traceback
        try:
            tb = traceback.format_exc()
            if tb and tb != "NoneType: None":
                print(f"[Agent] Traceback: {tb}")
        except:
            pass

    # Track if nurse has connected
    nurse_connected = asyncio.Event()
    
    # Periodic check task (declared early for cleanup access)
    periodic_check_task = None
    double_agent_check_task = None
    
    # Track when the problematic second agent is created
    second_agent_created_time = None
    
    # Monitor connection state for persistence
    @ctx.room.on("connection_state_changed")
    def on_connection_state_changed(state):
        print(f"[Agent] 🔌 Connection state changed: {state}")
        # Fix: Use correct enum value - check what values are available
        try:
            if hasattr(rtc.ConnectionState, 'DISCONNECTED'):
                if state == rtc.ConnectionState.DISCONNECTED:
                    print("[Agent] ⚠️ Connection lost - agent will attempt to maintain session")
            elif str(state) == "DISCONNECTED" or state.value == 0:  # Fallback check
                print("[Agent] ⚠️ Connection lost - agent will attempt to maintain session")
        except Exception as e:
            print(f"[Agent] Note: Could not check connection state: {e}")
        
        try:
            if hasattr(rtc.ConnectionState, 'CONNECTED'):
                if state == rtc.ConnectionState.CONNECTED:
                    print("[Agent] ✅ Connection established/restored")
            elif str(state) == "CONNECTED" or (hasattr(state, 'value') and state.value == 1):
                print("[Agent] ✅ Connection established/restored")
        except Exception:
            pass
    
    # CRITICAL: Check for double agents when new participants connect
    @ctx.room.on("participant_connected")
    def on_participant_connected_check_agent(participant):
        """Check if a newly connected participant is another agent."""
        nonlocal second_agent_created_time
        
        if not participant or not participant.identity:
            return
        
        local_participant = getattr(ctx.room, "local_participant", None)
        my_identity = local_participant.identity if local_participant else None
        
        # Skip if it's our own identity
        if my_identity and participant.identity == my_identity:
            return
        
        # Check if it's an agent (but not a transcription-only service)
        identity_lower = participant.identity.lower()
        if "agent" in identity_lower and "transcribe" not in identity_lower:
            # Check if it has audio tracks - if it has 0 tracks, it might be a transcription service
            audio_tracks = {
                k: v for k, v in participant.track_publications.items() 
                if v.kind == rtc.TrackKind.KIND_AUDIO
            }
            if len(audio_tracks) > 0:
                # This is a speaking agent with audio tracks - EXIT!
                print(f"[Agent] ❌❌❌ DOUBLE AGENT DETECTED! ❌❌❌")
                print(f"[Agent] Another speaking agent joined: {participant.identity}")
                print(f"[Agent] Agent has {len(audio_tracks)} audio track(s) - this will cause double voice!")
                print(f"[Agent] My identity: {my_identity}")
                print("[Agent] Exiting to prevent double agent/voice issue.")
                # Gracefully exit by raising SystemExit (allows cleanup)
                raise SystemExit("Double agent detected - exiting to prevent double voice")
            else:
                # Agent with 0 audio tracks - this is the problematic second agent
                second_agent_created_time = time.time()
                print(f"[Agent] ⚠️⚠️⚠️ PROBLEM: Agent participant with 0 audio tracks detected! ⚠️⚠️⚠️")
                print(f"[Agent] ⚠️ Identity: {participant.identity}")
                print(f"[Agent] ⚠️ My identity: {my_identity}")
                print(f"[Agent] ⚠️ This should NOT exist - input_audio_transcription should NOT create a separate agent")
                print(f"[Agent] ⚠️ This is likely a bug in LiveKit's OpenAI plugin")
                print(f"[Agent] ⚠️ All tracks: {list(participant.track_publications.keys())}")
                print(f"[Agent] ⚠️ Metadata: {getattr(participant, 'metadata', 'N/A')}")
                print(f"[Agent] ⚠️ Timestamp: {second_agent_created_time}")
                print(f"[Agent] ⚠️ Monitoring... will exit if transcription doesn't work after 1 minute")
    
    # Periodic double agent check (runs every 5 seconds)
    async def periodic_double_agent_check():
        """Periodically check for double agents."""
        check_count = 0
        while True:
            try:
                await asyncio.sleep(5)  # Check every 5 seconds
                check_count += 1
                
                local_participant = getattr(ctx.room, "local_participant", None)
                my_identity = local_participant.identity if local_participant else None
                
                if not my_identity:
                    continue
                
                # Count all agent participants
                other_agents = []
                for participant in ctx.room.remote_participants.values():
                    if not participant or not participant.identity:
                        continue
                    
                    # Skip if it's our own identity
                    if participant.identity == my_identity:
                        continue
                    
                    # Check if it's an agent
                    identity_lower = participant.identity.lower()
                    if "agent" in identity_lower and "transcribe" not in identity_lower:
                        audio_tracks = {
                            k: v for k, v in participant.track_publications.items() 
                            if v.kind == rtc.TrackKind.KIND_AUDIO
                        }
                        other_agents.append((participant.identity, len(audio_tracks)))
                
                # If we find ANY other agent, it's a problem
                # Even agents with 0 tracks shouldn't exist - they might be transcription services
                # that are incorrectly being created as separate participants
                if len(other_agents) > 0:
                    if check_count % 6 == 0:  # Log every 30 seconds (6 * 5s)
                        print(f"[Agent] ⚠️ PERIODIC CHECK #{check_count}: Found {len(other_agents)} other agent(s): {other_agents}")
                    
                    # If any agent has audio tracks, EXIT immediately
                    for agent_identity, audio_count in other_agents:
                        if audio_count > 0:
                            print(f"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT DETECTED! ❌❌❌")
                            print(f"[Agent] Found speaking agent: {agent_identity} with {audio_count} audio track(s)")
                            print(f"[Agent] My identity: {my_identity}")
                            print("[Agent] Exiting to prevent double agent/voice issue.")
                            import sys
                            sys.exit(0)
                    
                    # If we have agents with 0 tracks AND transcription isn't working, exit
                    # This suggests the transcription service is being created incorrectly
                    # Check if 1 minute has passed since second agent was created or since startup
                    if len(other_agents) > 0:
                        # Calculate time - use check_count as fallback if timestamp not available
                        time_elapsed = check_count * 5  # 5 seconds per check
                        if second_agent_created_time:
                            time_elapsed = time.time() - second_agent_created_time
                        
                        if time_elapsed > 60:  # After 1 minute
                            if len(agent.transcript) == 0:
                                print(f"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT + NO TRANSCRIPTION! ❌❌❌")
                                print(f"[Agent] Found {len(other_agents)} agent(s) with 0 audio tracks: {other_agents}")
                                print(f"[Agent] Transcription is NOT working (0 messages in transcript after {time_elapsed:.1f}s)")
                                print(f"[Agent] This suggests transcription service is incorrectly created as separate agent")
                                print(f"[Agent] My identity: {my_identity}")
                                print("[Agent] Exiting to prevent issues.")
                                # Gracefully exit by cancelling the main task
                                # This allows cleanup to run properly
                                raise SystemExit("Double agent detected - transcription not working")
            except asyncio.CancelledError:
                print("[Agent] Periodic double agent check cancelled")
                break
            except Exception as e:
                print(f"[Agent] Error in periodic double agent check: {e}")
                import traceback
                print(f"[Agent] Traceback: {traceback.format_exc()}")
    
    # Start periodic double agent check
    double_agent_check_task = asyncio.create_task(periodic_double_agent_check())
    print("[Agent] ✓ Started periodic double agent check (every 5 seconds)")
    
    # Also check immediately for any existing agents
    print("[Agent] 🔍 Checking for existing agents on startup...")
    local_participant = getattr(ctx.room, "local_participant", None)
    my_identity = local_participant.identity if local_participant else None
    other_agents_found = []
    if my_identity:
        for participant in ctx.room.remote_participants.values():
            if not participant or not participant.identity:
                continue
            if participant.identity == my_identity:
                continue
            identity_lower = participant.identity.lower()
            if "agent" in identity_lower and "transcribe" not in identity_lower:
                audio_tracks = {
                    k: v for k, v in participant.track_publications.items() 
                    if v.kind == rtc.TrackKind.KIND_AUDIO
                }
                other_agents_found.append((participant.identity, len(audio_tracks)))
                if len(audio_tracks) > 0:
                    print(f"[Agent] ❌❌❌ STARTUP CHECK: DOUBLE AGENT FOUND! ❌❌❌")
                    print(f"[Agent] Found speaking agent: {participant.identity} with {len(audio_tracks)} audio track(s)")
                    print("[Agent] Exiting to prevent double agent/voice issue.")
                    import sys
                    sys.exit(0)
        
        if len(other_agents_found) > 0:
            print(f"[Agent] ⚠️⚠️⚠️ STARTUP WARNING: Found {len(other_agents_found)} agent(s) with 0 audio tracks: {other_agents_found}")
            print(f"[Agent] ⚠️ These might be transcription services incorrectly created as separate participants")
            print(f"[Agent] ⚠️ If transcription doesn't work, this is likely the cause")
            print(f"[Agent] ⚠️ Monitoring... will exit if transcription doesn't start working after 1 minute")
    
    # Disconnect agent when nurse leaves (but wait to allow reconnection)
    @ctx.room.on("participant_disconnected")
    def on_participant_disconnected(participant):
        if participant.identity and participant.identity.startswith("nurse"):
            print(f"[Agent] Nurse disconnected: {participant.identity}")
            print("[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...")
            # Wait before disconnecting to allow for reconnection
            asyncio.create_task(handle_nurse_disconnect_with_delay())
    
    async def handle_nurse_disconnect_with_delay():
        """Wait before disconnecting to allow for reconnection."""
        print("[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...")
        await asyncio.sleep(30)
        
        # Check if nurse reconnected
        nurse_still_gone = True
        for participant in ctx.room.remote_participants.values():
            if participant.identity and participant.identity.startswith("nurse"):
                print(f"[Agent] ✅ Nurse reconnected: {participant.identity}")
                nurse_still_gone = False
                return
        
        if nurse_still_gone:
            print("[Agent] 🔴🔴🔴 NURSE DID NOT RECONNECT - DISCONNECTING 🔴🔴🔴")
            await handle_nurse_disconnect()
    
    async def handle_nurse_disconnect():
        """Handle nurse disconnection - generate final reports and disconnect."""
        print("[Agent] 🔴🔴🔴 NURSE DISCONNECTED 🔴🔴🔴")
        print(f"[Agent] 📊 Current transcript length: {len(agent.transcript)}")
        try:
            # Generate final summary and diagnosis if there's transcript
            if len(agent.transcript) > 0:
                print("[Agent] 🔄 Generating final summary and diagnosis before disconnect...")
                if len(agent.transcript) > 0:
                    print(f"[Agent] 📊 Transcript content:")
                    for i, line in enumerate(agent.transcript[-10:], 1):  # Show last 10 lines
                        print(f"[Agent]   {i}. {line}")
                
                summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)
                diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)
                
                summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)
                
                print(f"[Agent] 📊 Summary generated: {summary is not None}")
                print(f"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}")
                
                if not ctx.room.local_participant:
                    print("[Agent] ⚠️ No local participant - cannot publish")
                    return
                
                if summary:
                    payload = json.dumps({"type": "ai_summary", "summary": summary}).encode("utf-8")
                    print(f"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes) to topic 'lk-chat'...")
                    try:
                        await ctx.room.local_participant.publish_data(
                            payload,
                            topic="lk-chat",
                            reliable=True
                        )
                        print("[Agent] ✅✅✅ SUCCESS: Published final ai_summary (topic: lk-chat) ✅✅✅")
                    except Exception as e:
                        print(f"[Agent] ❌ ERROR publishing summary: {e}")
                else:
                    print("[Agent] ⚠️ Summary generation returned None")
                
                if final_diagnosis:
                    payload = json.dumps({
                        "type": "differential_diagnosis",
                        "diagnosis": final_diagnosis,
                        "is_final": True
                    }).encode("utf-8")
                    print(f"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes) to topic 'lk-chat'...")
                    try:
                        await ctx.room.local_participant.publish_data(
                            payload,
                            topic="lk-chat",
                            reliable=True
                        )
                        print("[Agent] ✅✅✅ SUCCESS: Published final differential_diagnosis (topic: lk-chat) ✅✅✅")
                    except Exception as e:
                        print(f"[Agent] ❌ ERROR publishing diagnosis: {e}")
                else:
                    print("[Agent] ⚠️ Diagnosis generation returned None")
            else:
                print("[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate reports")
                print("[Agent] ⚠️ No conversation was captured during the call")
            
            # Small delay to ensure messages are sent
            await asyncio.sleep(1)
            
        except Exception as e:
            print(f"[Agent] Error during nurse disconnect handling: {e}")
        finally:
            # Cancel periodic check task
            if periodic_check_task and not periodic_check_task.done():
                periodic_check_task.cancel()
                try:
                    await periodic_check_task
                except asyncio.CancelledError:
                    pass
            # Cancel double agent check task
            if double_agent_check_task and not double_agent_check_task.done():
                double_agent_check_task.cancel()
                try:
                    await double_agent_check_task
                except asyncio.CancelledError:
                    pass
            # Disconnect the agent from the room
            print("[Agent] Disconnecting from room...")
            await ctx.room.disconnect()
    
    # Also track when nurse connects
    @ctx.room.on("participant_connected")
    def on_nurse_connected(participant):
        if participant.identity and participant.identity.startswith("nurse"):
            print(f"[Agent] Nurse connected: {participant.identity}")
            nurse_connected.set()

    # Wait for patient participant to join
    print(f"[Agent] Checking for existing participants...")
    print(f"[Agent] Remote participants: {[(p.identity, p.sid) for p in ctx.room.remote_participants.values()]}")
    
    patient_participant = None
    
    for p in ctx.room.remote_participants.values():
        print(f"[Agent] Checking participant: {p.identity} (starts with 'patient'? {p.identity and p.identity.startswith('patient')})")
        if p.identity and p.identity.startswith("patient"):
            patient_participant = p
            print(f"[Agent] ✓ Found patient already in room: {p.identity}")
            break
    
    if not patient_participant:
        print("[Agent] ⏳ No patient found - waiting for patient to join...")
        print("[Agent] Patient window should open automatically. If not, check browser console.")
        patient_joined = asyncio.Event()
        
        def on_participant_connected(participant):
            nonlocal patient_participant
            print(f"[Agent] Participant connected event: {participant.identity}")
            if participant.identity and participant.identity.startswith("patient"):
                patient_participant = participant
                print(f"[Agent] ✓ Patient joined: {participant.identity}")
                patient_joined.set()
            else:
                print(f"[Agent] Participant '{participant.identity}' is not a patient (doesn't start with 'patient')")
        
        ctx.room.on("participant_connected", on_participant_connected)
        
        try:
            print("[Agent] Waiting up to 300 seconds for patient to join...")
            await asyncio.wait_for(patient_joined.wait(), timeout=300)
            print("[Agent] ✓ Patient joined successfully!")
        except asyncio.CancelledError:
            # LiveKit will cancel the job when the room/call ends. Exit cleanly to avoid
            # "Task was destroyed but it is pending" warnings.
            print("[Agent] Job cancelled while waiting for patient (call likely ended). Exiting.")
            return
        except asyncio.TimeoutError:
            print("[Agent] ✗ TIMEOUT: Patient did not join within 300 seconds")
            print("[Agent] Troubleshooting:")
            print("[Agent]   1. Check if patient window opened automatically")
            print("[Agent]   2. Check browser console for connection errors")
            print("[Agent]   3. Verify patient token was generated correctly")
            return
        finally:
            # Best-effort cleanup of the handler
            try:
                ctx.room.off("participant_connected", on_participant_connected)
            except Exception:
                pass
    else:
        print(f"[Agent] ✓ Patient already in room: {patient_participant.identity}")

    # Explicitly subscribe ONLY to patient and nurse audio tracks (NOT agents)
    async def ensure_patient_audio_subscription():
        """Ensure we're subscribed to patient and nurse audio tracks, but NOT agent tracks."""
        if not patient_participant:
            return
        
        try:
            # Wait a bit for tracks to be published
            await asyncio.sleep(1)
            
            # Get all track publications
            all_tracks = patient_participant.track_publications
            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}
            
            print(f"[Agent] Checking patient audio tracks: {len(audio_tracks)} found")
            
            # Manually subscribe to patient audio tracks (since we're using NO_AUTO_SUBSCRIBE)
            for track_sid, track_pub in audio_tracks.items():
                if not track_pub.subscribed:
                    try:
                        if hasattr(track_pub, 'set_subscribed'):
                            result = track_pub.set_subscribed(True)
                            if result is not None:
                                try:
                                    await result
                                except TypeError:
                                    pass
                            print(f"[Agent] ✓ Manually subscribed to patient audio track {track_sid}")
                    except Exception as e:
                        print(f"[Agent] ⚠️ Could not subscribe to patient track {track_sid}: {e}")
                else:
                    print(f"[Agent] ✓ Track {track_sid} is already subscribed")
                
                # Check if track is muted
                if track_pub.muted:
                    print(f"[Agent] ⚠️ WARNING: Patient audio track {track_sid} is MUTED!")
                else:
                    print(f"[Agent] ✓ Patient audio track {track_sid} is NOT muted")
            
            # Also subscribe to nurse audio tracks (but NOT agents)
            for remote_participant in ctx.room.remote_participants.values():
                if not remote_participant or not remote_participant.identity:
                    continue
                
                # Only subscribe to nurse audio, NOT agents
                if remote_participant.identity.startswith("nurse-"):
                    nurse_audio_tracks = {
                        k: v for k, v in remote_participant.track_publications.items() 
                        if v.kind == rtc.TrackKind.KIND_AUDIO
                    }
                    for track_sid, track_pub in nurse_audio_tracks.items():
                        if not track_pub.subscribed:
                            try:
                                if hasattr(track_pub, 'set_subscribed'):
                                    result = track_pub.set_subscribed(True)
                                    if result is not None:
                                        try:
                                            await result
                                        except TypeError:
                                            pass
                                    print(f"[Agent] ✓ Manually subscribed to nurse audio track {track_sid}")
                            except Exception as e:
                                print(f"[Agent] ⚠️ Could not subscribe to nurse track {track_sid}: {e}")
        except Exception as e:
            print(f"[Agent] Error checking/subscribing to audio tracks: {e}")
    
    # Set up listener for when patient publishes tracks
    async def handle_track_published_async(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):
        """Handle when patient publishes a new track (async handler)."""
        if participant.identity != patient_participant.identity:
            return
        
        if publication.kind == rtc.TrackKind.KIND_AUDIO:
            print(f"[Agent] 🔊 Patient published audio track: {publication.sid}")
            # Note: Tracks are automatically subscribed when using RoomInputOptions
            # No need to manually subscribe - LiveKit handles this
            
            # Check if muted
            if publication.muted:
                print(f"[Agent] ⚠️ WARNING: New patient audio track is MUTED!")
            else:
                print(f"[Agent] ✓ New patient audio track is NOT muted")
                print(f"[Agent] ✓ Track will be automatically subscribed by RoomInputOptions")
    
    # Register track published handler (sync wrapper for async handler)
    def on_track_published(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):
        """Synchronous wrapper for track_published event."""
        # Log ALL track publications for debugging
        participant_identity = participant.identity if participant else 'None'
        is_agent = "agent" in participant_identity.lower() if participant_identity else False
        print(f"[Agent] 🔍🔍🔍 TRACK PUBLISHED EVENT 🔍🔍🔍")
        print(f"[Agent] 🔍 Track SID: {publication.sid}")
        print(f"[Agent] 🔍 Participant: {participant_identity}")
        print(f"[Agent] 🔍 Track kind: {publication.kind}")
        print(f"[Agent] 🔍 Is agent track: {is_agent}")
        if is_agent:
            print(f"[Agent] ⚠️⚠️⚠️ WARNING: Agent track published - will check for subscriptions!")
        asyncio.create_task(handle_track_published_async(publication, participant))
    
    ctx.room.on("track_published", on_track_published)
    print("[Agent] ✓ Registered track_published handler for patient audio")
    
    # CRITICAL: Prevent agent from subscribing to its own audio tracks (prevents echo/feedback)
    async def unsubscribe_from_agent_audio_tracks():
        """Aggressively unsubscribe from ALL agent audio tracks (own and other agents) to prevent echo."""
        if not local_participant:
            return
        
        try:
            unsubscribed_count = 0
            total_agent_tracks = 0
            subscribed_agent_tracks = 0
            
            print(f"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍")
            print(f"[Agent] 🔍 Local participant identity: {local_participant.identity}")
            print(f"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}")
            
            # CRITICAL: Unsubscribe from ALL agents' audio tracks (including other agents in the room)
            # This prevents echo when multiple agents are in the same room
            for remote_participant in ctx.room.remote_participants.values():
                if not remote_participant or not remote_participant.identity:
                    continue
                
                # Check if this is ANY agent (own or other agents)
                remote_identity = remote_participant.identity
                is_agent = (
                    remote_identity == local_participant.identity or  # Own audio
                    remote_identity.lower().startswith("agent-") or   # Other agents
                    "agent" in remote_identity.lower()                # Any agent-like identity
                )
                
                if is_agent:
                    # Unsubscribe from ALL agent audio tracks
                    remote_audio_tracks = {
                        k: v for k, v in remote_participant.track_publications.items() 
                        if v.kind == rtc.TrackKind.KIND_AUDIO
                    }
                    total_agent_tracks += len(remote_audio_tracks)
                    
                    print(f"[Agent] 🔍 Found AGENT participant: {remote_identity}")
                    print(f"[Agent] 🔍   - Has {len(remote_audio_tracks)} audio track(s)")
                    
                    for track_sid, track_pub in remote_audio_tracks.items():
                        # Only RemoteTrackPublication has 'subscribed' attribute
                        is_subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed
                        if is_subscribed:
                            subscribed_agent_tracks += 1
                            print(f"[Agent] 🔍   - Track {track_sid}: SUBSCRIBED (THIS CAUSES ECHO!)")
                        else:
                            print(f"[Agent] 🔍   - Track {track_sid}: NOT subscribed (good)")
                        
                        if is_subscribed:
                            try:
                                # Check if set_subscribed exists and is callable
                                if hasattr(track_pub, 'set_subscribed'):
                                    result = track_pub.set_subscribed(False)
                                    # If it returns a coroutine, await it; otherwise it's synchronous
                                    if result is not None:
                                        try:
                                            await result
                                        except TypeError:
                                            # Not awaitable, that's fine - it's synchronous
                                            pass
                                    unsubscribed_count += 1
                                    if remote_identity == local_participant.identity:
                                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OWN audio track {track_sid} (prevents echo!)")
                                    else:
                                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OTHER AGENT audio track {track_sid} from {remote_identity} (prevents echo!)")
                            except Exception as e:
                                print(f"[Agent] ❌ Error unsubscribing from {track_sid}: {e}")
                else:
                    # Log non-agent participants for debugging
                    remote_audio_tracks = {
                        k: v for k, v in remote_participant.track_publications.items() 
                        if v.kind == rtc.TrackKind.KIND_AUDIO
                    }
                    if len(remote_audio_tracks) > 0:
                        print(f"[Agent] 🔍 Found NON-AGENT participant: {remote_identity} ({len(remote_audio_tracks)} audio tracks)")
            
            print(f"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍")
            print(f"[Agent] 🔍 Total agent audio tracks found: {total_agent_tracks}")
            print(f"[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): {subscribed_agent_tracks}")
            print(f"[Agent] 🔍 Unsubscribed tracks: {unsubscribed_count}")
            
            if subscribed_agent_tracks > 0:
                print(f"[Agent] ⚠️⚠️⚠️ WARNING: Found {subscribed_agent_tracks} subscribed agent audio track(s) - THIS IS CAUSING ECHO!")
            if unsubscribed_count > 0:
                print(f"[Agent] ⚠️⚠️⚠️ WARNING: Unsubscribed from {unsubscribed_count} agent audio track(s) - echo was happening!")
        except Exception as e:
            print(f"[Agent] ❌ Error in echo prevention check: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
    
    # Alias for backward compatibility
    unsubscribe_from_own_audio_tracks = unsubscribe_from_agent_audio_tracks
    
    async def handle_local_track_published(publication: rtc.TrackPublication):
        """Handle when agent publishes its own audio track - immediately prevent echo."""
        if publication.kind == rtc.TrackKind.KIND_AUDIO and local_participant:
            try:
                # LocalTrackPublication doesn't have 'subscribed' attribute
                # But we should check if this track appears as a remote track that's subscribed
                print(f"[Agent] 🔇🔇🔇 Local audio track published {publication.sid} - immediately preventing echo...")
                # Immediately unsubscribe from all agent audio (including this new track)
                await unsubscribe_from_agent_audio_tracks()
                # Also schedule another check in case subscription happens asynchronously
                await asyncio.sleep(0.1)
                await unsubscribe_from_agent_audio_tracks()
            except Exception as e:
                print(f"[Agent] Note: Could not check own audio track: {e}")
    
    def on_local_track_published(publication: rtc.TrackPublication):
        """Synchronous wrapper for local track published event."""
        asyncio.create_task(handle_local_track_published(publication))
    
    # Use room's local_track_published event instead of local_participant.on()
    ctx.room.on("local_track_published", on_local_track_published)
    print("[Agent] ✓ Registered handler to prevent subscribing to own audio tracks")
    
    # Also handle track_subscribed events to catch any auto-subscriptions
    async def handle_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):
        """Unsubscribe from agent's own audio tracks if they get auto-subscribed."""
        if not local_participant or publication.kind != rtc.TrackKind.KIND_AUDIO:
            return
        
        # Log ALL track subscriptions for debugging
        participant_identity = None
        try:
            if participant and hasattr(participant, 'identity'):
                participant_identity = participant.identity
            elif hasattr(publication, 'participant') and publication.participant:
                participant_identity = publication.participant.identity
        except Exception:
            pass
        
        print(f"[Agent] 🔍🔍🔍 TRACK SUBSCRIBED EVENT 🔍🔍🔍")
        print(f"[Agent] 🔍 Track SID: {publication.sid}")
        print(f"[Agent] 🔍 Participant: {participant_identity}")
        print(f"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}")
        print(f"[Agent] 🔍 Track kind: {publication.kind}")
        print(f"[Agent] 🔍 Is subscribed: {hasattr(publication, 'subscribed') and publication.subscribed if hasattr(publication, 'subscribed') else 'N/A'}")
        
        # Check if this is ANY agent's track (own or other agents) - unsubscribe from ALL agents
        is_agent_track = False
        try:
            if participant and hasattr(participant, 'identity'):
                participant_identity = participant.identity
                is_agent_track = (
                    participant_identity == local_participant.identity or  # Own audio
                    participant_identity.lower().startswith("agent-") or   # Other agents
                    "agent" in participant_identity.lower()                # Any agent-like identity
                )
            elif hasattr(publication, 'participant') and publication.participant:
                participant_identity = publication.participant.identity
                is_agent_track = (
                    participant_identity == local_participant.identity or
                    participant_identity.lower().startswith("agent-") or
                    "agent" in participant_identity.lower()
                )
        except Exception as e:
            print(f"[Agent] Note: Could not check participant identity: {e}")
        
        if is_agent_track:
            print(f"[Agent] ⚠️⚠️⚠️ CRITICAL: AGENT TRACK SUBSCRIBED - THIS WILL CAUSE ECHO! ⚠️⚠️⚠️")
            print(f"[Agent] ⚠️ Track: {publication.sid}, Participant: {participant_identity}")
            try:
                # Always try to unsubscribe when track_subscribed event fires for agent tracks
                # This event fires when subscription happens, so we must unsubscribe immediately
                if hasattr(publication, 'set_subscribed'):
                    result = publication.set_subscribed(False)
                    # If it returns a coroutine, await it; otherwise it's synchronous
                    if result is not None:
                        try:
                            await result
                        except TypeError:
                            # Not awaitable, that's fine - it's synchronous
                            pass
                    if participant_identity and participant_identity == local_participant.identity:
                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OWN audio track {publication.sid} (prevents echo during conversation!)")
                    else:
                        print(f"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OTHER AGENT audio track {publication.sid} from {participant_identity} (prevents echo!)")
                # Also trigger a full check to catch any other subscriptions
                asyncio.create_task(unsubscribe_from_agent_audio_tracks())
            except Exception as e:
                print(f"[Agent] ⚠️ Error unsubscribing from agent track: {e}")
                # Still trigger full check even if individual unsubscribe failed
                asyncio.create_task(unsubscribe_from_agent_audio_tracks())
    
    def on_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):
        """Synchronous wrapper for track_subscribed event."""
        asyncio.create_task(handle_track_subscribed(track, publication, participant))
        
        # Capture audio frames from patient for Whisper transcription
        if (track.kind == rtc.TrackKind.KIND_AUDIO and 
            participant and 
            participant.identity and 
            "patient" in participant.identity.lower() and
            not participant.identity.startswith("agent")):
            print(f"[Agent] 🎤 Patient audio track subscribed - setting up Whisper audio capture")
            asyncio.create_task(capture_patient_audio_for_whisper(track))
    
    ctx.room.on("track_subscribed", on_track_subscribed)
    
    # Audio capture function for Whisper - works independently of AgentSession
    async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):
        """Capture audio frames from patient track and buffer for Whisper transcription."""
        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, accumulated_text, realtime_transcription_task
        
        try:
            audio_stream = rtc.AudioStream(track)
            print("[Agent] ✅ AudioStream created for patient track")
            
            # Track audio levels to detect speech
            audio_level_threshold = 0.01  # Minimum audio level to consider as speech
            consecutive_speech_frames = 0
            consecutive_silence_frames = 0
            frames_for_speech = 5  # Need 5 frames of speech to trigger
            frames_for_silence = 10  # Need 10 frames of silence to stop
            
            frame_count = 0
            @audio_stream.on("frame_received")
            def on_audio_frame(frame: rtc.AudioFrame):
                nonlocal patient_audio_buffer, patient_speaking, last_speech_time, frame_count
                nonlocal consecutive_speech_frames, consecutive_silence_frames, accumulated_text, realtime_transcription_task
                
                frame_count += 1
                if frame_count % 100 == 0:  # Log every 100 frames
                    print(f"[Agent] 🎵 Audio frames received: {frame_count} (patient_speaking={patient_speaking})")
                
                try:
                    # Calculate audio level to detect speech
                    import numpy as np
                    if hasattr(frame, 'data'):
                        if isinstance(frame.data, np.ndarray):
                            # Calculate RMS (root mean square) for audio level
                            audio_level = np.sqrt(np.mean(frame.data.astype(np.float32) ** 2))
                            
                            # Detect speech based on audio level
                            if audio_level > audio_level_threshold:
                                consecutive_speech_frames += 1
                                consecutive_silence_frames = 0
                                
                                # Start capturing if we detect speech
                                if not patient_speaking and consecutive_speech_frames >= frames_for_speech:
                                    patient_speaking = True
                                    last_speech_time = time.time()
                                    patient_audio_buffer.clear()
                                    accumulated_text = ""  # Reset accumulated text
                                    print("[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING (detected via audio level) 🎤🎤🎤")
                                    print(f"[Agent] 🎤 Audio level: {audio_level:.4f} (threshold: {audio_level_threshold})")
                                    # Start real-time transcription task
                                    if realtime_transcription_task is None or realtime_transcription_task.done():
                                        realtime_transcription_task = asyncio.create_task(process_realtime_transcription())
                            else:
                                consecutive_speech_frames = 0
                                consecutive_silence_frames += 1
                                
                                # Stop capturing if we detect silence
                                if patient_speaking and consecutive_silence_frames >= frames_for_silence:
                                    patient_speaking = False
                                    last_speech_time = time.time()
                                    print("[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING (detected via audio level) 🎤🎤🎤")
                                    print(f"[Agent] 🎤 Final audio level: {audio_level:.4f}")
                            
                            # Always capture audio if patient is speaking
                            if patient_speaking:
                                # Convert AudioFrame to bytes (PCM 16-bit)
                                audio_data = frame.data.astype(np.int16).tobytes()
                                patient_audio_buffer.append(audio_data)
                                last_speech_time = time.time()
                        else:
                            # Fallback for non-numpy data
                            if patient_speaking:
                                audio_data = bytes(frame.data)
                                patient_audio_buffer.append(audio_data)
                                last_speech_time = time.time()
                except Exception as e:
                    print(f"[Agent] ⚠️ Error processing audio frame: {e}")
                    import traceback
                    print(f"[Agent] Traceback: {traceback.format_exc()}")
            
            print("[Agent] ✅ Audio frame capture set up for Whisper transcription (independent of AgentSession)")
            print("[Agent] ✅ Will detect speech via audio level analysis")
        except Exception as e:
            print(f"[Agent] ⚠️ Error setting up audio capture: {e}")
            import traceback
            print(f"[Agent] Traceback: {traceback.format_exc()}")
    print("[Agent] ✓ Registered handler to prevent auto-subscribing to own audio tracks")
    
    # Immediately unsubscribe from any existing own audio tracks
    if local_participant:
        print("[Agent] 🔇🔇🔇 Immediately checking and unsubscribing from own audio tracks...")
        await unsubscribe_from_own_audio_tracks()

    try:
        participant_identity = patient_participant.identity if patient_participant else None
        print(f"[Agent] Starting session with patient: {participant_identity}")
        print(f"[Agent] Room has {len(ctx.room.remote_participants)} remote participants")
        
        # CRITICAL: Wait for patient to enable microphone BEFORE starting session
        # RoomInputOptions works best when tracks already exist
        print("[Agent] ⚠️ Waiting for patient to enable microphone...")
        max_wait = 30  # Wait up to 30 seconds
        wait_start = time.time()
        while time.time() - wait_start < max_wait:
            await ensure_patient_audio_subscription()
            if patient_participant:
                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                               if v.kind == rtc.TrackKind.KIND_AUDIO}
                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]
                if len(unmuted_tracks) > 0:
                    print(f"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session")
                    break
            await asyncio.sleep(1)
        else:
            print("[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s")
            print("[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled")
        
    # Ensure we're subscribed to patient audio before starting session
    await ensure_patient_audio_subscription()
    
    # Configure room input - listen to patient's audio
    # RoomInputOptions tells the session which participant's audio to process
    # Verify RealtimeModel is configured correctly
    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession
    print("[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍")
    print(f"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}")
    print(f"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)")
    print(f"[Agent] ✅ This avoids the double agent participant bug")
    print("[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍")        
        room_input_opts = RoomInputOptions(
            participant_identity=participant_identity,
        )
        print(f"[Agent] RoomInputOptions configured:")
        print(f"[Agent]   - participant_identity: {participant_identity}")
        print(f"[Agent]   - This tells the session to listen to: {participant_identity}")
        
        # Verify patient participant exists and has audio
        if patient_participant:
            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                           if v.kind == rtc.TrackKind.KIND_AUDIO}
            print(f"[Agent]   - Patient has {len(audio_tracks)} audio track(s)")
            for track_sid, track_pub in audio_tracks.items():
                print(f"[Agent]     Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
        
        print(f"[Agent] Starting AgentSession with RoomInputOptions...")
        print(f"[Agent] ⚠️ CRITICAL: Verifying patient participant before session start...")
        if not patient_participant:
            print("[Agent] ❌❌❌ ERROR: patient_participant is None!")
            print("[Agent] ❌ Cannot start session without patient participant")
            return
        print(f"[Agent] ✓ Patient participant exists: {patient_participant.identity}")
        
        # Double-check audio tracks exist right before starting
        audio_tracks_check = {k: v for k, v in patient_participant.track_publications.items() 
                             if v.kind == rtc.TrackKind.KIND_AUDIO}
        print(f"[Agent] ⚠️ Audio tracks check before session.start(): {len(audio_tracks_check)}")
        if len(audio_tracks_check) == 0:
            print("[Agent] ⚠️⚠️⚠️ WARNING: No audio tracks found right before session.start()!")
            print("[Agent] ⚠️ Patient must enable microphone BEFORE session starts")
            print("[Agent] ⚠️ Session will start but won't receive audio until patient enables mic")
        else:
            for track_sid, track_pub in audio_tracks_check.items():
                print(f"[Agent] ✓ Found track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
        
        # NOTE: We're using OpenAI Whisper API directly for transcription, not LiveKit's plugin
        # The LiveKit transcription stream handler is disabled to avoid double agent participant bug
        # The entire transcription handler code has been removed
        print("[Agent] ✅ Using OpenAI Whisper API for transcription (LiveKit plugin disabled)")
        
        # Removed: async_handle_transcription_stream function
        # Removed: handle_transcription_stream wrapper
        # Removed: ctx.room.register_text_stream_handler registration
        
        # DEBUG: Verify transcription config before starting session
        print("[Agent] 🔍🔍🔍 PRE-START TRANSCRIPTION VERIFICATION 🔍🔍🔍")
        try:
            if hasattr(session, 'llm') and session.llm:
                llm = session.llm
                print(f"[Agent] 🔍 Session LLM type: {type(llm).__name__}")
                print(f"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}")
                
                # Check for transcription config
                if hasattr(llm, 'input_audio_transcription'):
                    print(f"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}")
                elif hasattr(llm, 'inputAudioTranscription'):
                    print(f"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}")
                elif hasattr(llm, '_config'):
                    config = getattr(llm, '_config', {})
                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')
                    if trans_config:
                        print(f"[Agent] ✅ Found transcription in _config: {trans_config}")
                    else:
                        print("[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!")
                        print(f"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}")
                else:
                    print("[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!")
                    print("[Agent] ⚠️ This may mean transcription is not enabled!")
            else:
                print("[Agent] ⚠️ Session has no LLM attribute!")
        except Exception as e:
            print(f"[Agent] ⚠️ Could not verify transcription config: {e}")
        print("[Agent] 🔍🔍🔍 END PRE-START VERIFICATION 🔍🔍🔍")
        
        await session.start(
            room=ctx.room,
            agent=agent,
            room_input_options=room_input_opts,
        )
        print(f"[Agent] ✓ Session.start() completed")
        print("[Agent] ✓ Session started successfully")
        
        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts
        # Session.start() may cause auto-subscription to own audio, causing echo
        print("[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...")
        print("[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍")
        await unsubscribe_from_agent_audio_tracks()
        print("[Agent] ✓✓✓ Post-session-start anti-echo check completed")
        
        # CRITICAL FIX: Manually trigger audio capture for already-subscribed patient tracks
        # The track_subscribed event won't fire for tracks that were already subscribed before the handler was registered
        print("[Agent] 🎤🎤🎤 MANUALLY SETTING UP AUDIO CAPTURE FOR EXISTING PATIENT TRACKS 🎤🎤🎤")
        if patient_participant:
            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                           if v.kind == rtc.TrackKind.KIND_AUDIO}
            print(f"[Agent] Found {len(audio_tracks)} patient audio track(s)")
            for track_sid, track_pub in audio_tracks.items():
                print(f"[Agent] 🔍 Checking track {track_sid}: subscribed={track_pub.subscribed}")
                if track_pub.subscribed:
                    # Check if track object is available
                    if hasattr(track_pub, 'track') and track_pub.track:
                        print(f"[Agent] ✅ Track {track_sid} has track object - setting up Whisper audio capture")
                        asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))
                    else:
                        print(f"[Agent] ⚠️ Track {track_sid} is subscribed but track object not available yet")
                        print(f"[Agent] ⚠️ Waiting for track object...")
                        # Wait a bit for track object to become available
                        await asyncio.sleep(1)
                        if hasattr(track_pub, 'track') and track_pub.track:
                            print(f"[Agent] ✅ Track {track_sid} track object now available - setting up capture")
                            asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))
                        else:
                            print(f"[Agent] ❌ Track {track_sid} track object still not available")
                else:
                    print(f"[Agent] ⚠️ Track {track_sid} is not subscribed yet")
        else:
            print("[Agent] ⚠️ No patient participant found")
        print("[Agent] 🎤🎤🎤 AUDIO CAPTURE SETUP COMPLETE 🎤🎤🎤")
        
        # Verify session is actually listening
        print(f"[Agent] ⚠️ Post-start verification:")
        room_input_identity = getattr(room_input_opts, 'participant_identity', None)
        patient_identity = patient_participant.identity if patient_participant else None
        print(f"[Agent]   - RoomInputOptions participant_identity: {room_input_identity}")
        print(f"[Agent]   - Patient participant identity: {patient_identity}")
        if room_input_identity == patient_identity:
            print(f"[Agent]   ✅ MATCH - RoomInputOptions correctly configured!")
        else:
            print(f"[Agent]   ❌❌❌ MISMATCH - This will prevent transcription!")
            print(f"[Agent]   ❌ RoomInputOptions is listening to: {room_input_identity}")
            print(f"[Agent]   ❌ But patient is: {patient_identity}")
        
        # Check if session has access to room audio
        print(f"[Agent] ⚠️ Session audio input verification:")
        print(f"[Agent]   - Session room: {session.room.name if hasattr(session, 'room') and session.room else 'Not set'}")
        print(f"[Agent]   - Session agent: {session.agent.__class__.__name__ if hasattr(session, 'agent') and session.agent else 'Not set'}")
        print(f"[Agent]   - Session room_input_options: {session.room_input_options if hasattr(session, 'room_input_options') else 'Not set'}")
        print("[Agent] " + "="*60)
        print("[Agent] 📊 DIAGNOSTIC SUMMARY:")
        print(f"[Agent]   ✓ Patient participant: {participant_identity}")
        print(f"[Agent]   ✓ RoomInputOptions: listening to {participant_identity}")
        if patient_participant:
            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                           if v.kind == rtc.TrackKind.KIND_AUDIO}
            print(f"[Agent]   ✓ Patient audio tracks: {len(audio_tracks)}")
            for track_sid, track_pub in audio_tracks.items():
                print(f"[Agent]     - {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
        print("[Agent] " + "="*60)
        print("[Agent] 🔊 PATIENT INSTRUCTIONS:")
        print("[Agent]   1. Make sure microphone is enabled (not muted)")
        print("[Agent]   2. Speak clearly into microphone")
        print("[Agent]   3. Wait for AI to respond")
        print("[Agent] 🔊 EXPECTED LOGS WHEN PATIENT SPEAKS:")
        print("[Agent]   → 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT")
        print("[Agent]   → 🎤🎤🎤 PATIENT STARTED SPEAKING")
        print("[Agent]   → 🎤🎤🎤 PATIENT STOPPED SPEAKING")
        print("[Agent]   → 🔊 Patient speech detected: '...'")
        print("[Agent] " + "="*60)
        
        # Check audio subscription again after session starts
        await asyncio.sleep(2)
        await ensure_patient_audio_subscription()
        
        # Log current state
        print(f"[Agent] 📊 Current transcript: {len(agent.transcript)} messages")
        if len(agent.transcript) == 0:
            print("[Agent] ⚠️ Transcript is empty - waiting for patient to speak...")
            print("[Agent] ⚠️ Summary/diagnosis will only generate after conversation starts")
        
        # CRITICAL: Start continuous echo prevention task
        # This continuously monitors and unsubscribes from agent audio tracks to prevent echo
        async def continuous_echo_prevention():
            """Continuously monitor and unsubscribe from agent audio tracks to prevent echo."""
            while True:
                try:
                    await asyncio.sleep(1)  # Check every 1 second
                    # Continuously unsubscribe from agent audio tracks
                    await unsubscribe_from_agent_audio_tracks()
                except asyncio.CancelledError:
                    print("[Agent] Continuous echo prevention task cancelled")
                    raise
                except Exception as e:
                    print(f"[Agent] Error in continuous echo prevention: {e}")
        
        # Start continuous echo prevention task
        echo_prevention_task = asyncio.create_task(continuous_echo_prevention())
        print("[Agent] ✓ Started continuous echo prevention task (checks every 1 second)")
        
        # Start periodic audio diagnostics
        async def periodic_audio_diagnostics():
            """Periodically check if audio is being received."""
            while True:
                await asyncio.sleep(10)  # Check every 10 seconds
                if not patient_participant:
                    print("[Agent] ⚠️ [DIAGNOSTIC] Patient participant is None")
                    continue
                
                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() 
                               if v.kind == rtc.TrackKind.KIND_AUDIO}
                print(f"[Agent] ⚠️ [DIAGNOSTIC] Patient has {len(audio_tracks)} audio track(s)")
                for track_sid, track_pub in audio_tracks.items():
                    print(f"[Agent] ⚠️ [DIAGNOSTIC] Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}")
                
                if len(agent.transcript) == 0:
                    print("[Agent] ⚠️ [DIAGNOSTIC] No transcription yet - audio may not be reaching session")
                    print("[Agent] ⚠️ [DIAGNOSTIC] Expected events when patient speaks:")
                    print("[Agent]      1. 🎵 AUDIO DATA RECEIVED FROM PATIENT")
                    print("[Agent]      2. 🎤 PATIENT STARTED SPEAKING")
                    print("[Agent]      3. 🎤 PATIENT STOPPED SPEAKING")
                    print("[Agent]      4. 🔊 PATIENT SPEECH COMMITTED")
                else:
                    print(f"[Agent] ✓ [DIAGNOSTIC] Transcription working! {len(agent.transcript)} messages captured")
        
        # Start diagnostics task
        asyncio.create_task(periodic_audio_diagnostics())
        print("[Agent] ✓ Started periodic audio diagnostics (every 10s)")
    except Exception as e:
        print(f"[Agent] ✗ ERROR starting session: {e}")
        import traceback
        print(f"[Agent] Traceback: {traceback.format_exc()}")
        print("[Agent] Check your LiveKit and OpenAI configuration")
        print("[Agent] Common issues:")
        print("[Agent]   1. OPENAI_API_KEY not set or invalid")
        print("[Agent]   2. Patient not connected or microphone disabled")
        print("[Agent]   3. LiveKit connection issues")
        return

    # Initial greeting - instructions are already set in agent creation
    # The agent will greet naturally based on its instructions when patient speaks
    try:
        initial_greeting_instruction = build_initial_greeting(patient_data)
        print(f"[Agent] 📢 Initial greeting instruction prepared")
        print("[Agent] ✓ Agent instructions already include greeting guidance")
        print("[Agent] 🔊 Agent will greet patient when patient speaks")
        print("[Agent] The agent's instructions include: greet warmly, introduce yourself, ask how they're feeling")
    except Exception as e:
        print(f"[Agent] ✗ ERROR preparing initial greeting: {e}")
        import traceback
        print(f"[Agent] Traceback: {traceback.format_exc()}")
        # Continue anyway - agent should still respond to speech

    print("[Agent] Session running - AI Mode active")
    print("[Agent] - AI speaks to patient, nurse mic disabled")
    print("[Agent] - When nurse takes over: AI listens, generates diagnosis")
    print(f"[Agent] Patient participant: {patient_participant.identity if patient_participant else 'None'}")
    print(f"[Agent] Listening for patient speech...")
    
    # CRITICAL: Periodic check to prevent agent from subscribing to its own audio (prevents echo)
    async def periodic_anti_echo_check():
        """Periodically check and unsubscribe from agent's own audio tracks to prevent echo."""
        check_count = 0
        try:
            while True:
                await asyncio.sleep(0.2)  # Check every 0.2 seconds - extremely aggressive prevention
                check_count += 1
                # Every 5 checks (1 second), log a summary
                if check_count % 5 == 0:
                    print(f"[Agent] 🔍 Periodic anti-echo check #{check_count} (every 0.2s)")
                await unsubscribe_from_agent_audio_tracks()
        except Exception as e:
            print(f"[Agent] Error in anti-echo check: {e}")
    
    # Start anti-echo check immediately (before session starts)
    anti_echo_task = asyncio.create_task(periodic_anti_echo_check())
    print("[Agent] ✓✓✓ Started extremely aggressive anti-echo check (every 0.2s)")
    
    # Also add periodic participant audit to detect duplicate agents
    async def periodic_participant_audit():
        """Periodically audit all participants to detect duplicate agents or subscription issues."""
        try:
            while True:
                await asyncio.sleep(5)  # Check every 5 seconds
                print(f"[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍")
                print(f"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}")
                print(f"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}")
                
                agent_count = 0
                for participant in ctx.room.remote_participants.values():
                    if not participant or not participant.identity:
                        continue
                    is_agent = "agent" in participant.identity.lower()
                    if is_agent:
                        agent_count += 1
                        audio_tracks = {
                            k: v for k, v in participant.track_publications.items() 
                            if v.kind == rtc.TrackKind.KIND_AUDIO
                        }
                        subscribed_tracks = sum(1 for t in audio_tracks.values() 
                                                if hasattr(t, 'subscribed') and t.subscribed)
                        print(f"[Agent] 🔍 AGENT FOUND: {participant.identity}")
                        print(f"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}")
                        print(f"[Agent] 🔍   - Subscribed tracks: {subscribed_tracks} (CAUSES ECHO IF > 0)")
                        if subscribed_tracks > 0:
                            print(f"[Agent] ⚠️⚠️⚠️ WARNING: Agent {participant.identity} has {subscribed_tracks} subscribed audio track(s) - THIS CAUSES ECHO!")
                
                if agent_count > 1:
                    print(f"[Agent] ⚠️⚠️⚠️ WARNING: Found {agent_count} agents in room - this may cause echo!")
                print(f"[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍")
        except Exception as e:
            print(f"[Agent] Error in participant audit: {e}")
    
    # Start participant audit
    asyncio.create_task(periodic_participant_audit())
    print("[Agent] ✓ Started periodic participant audit (every 5s)")
    
    # Periodic check to ensure patient audio tracks are subscribed
    async def periodic_audio_check():
        """Periodically check and ensure patient audio tracks are subscribed."""
        try:
            while True:
                await asyncio.sleep(5)  # Check every 5 seconds
                if not patient_participant:
                    print("[Agent] ⚠️ Periodic check: No patient_participant object")
                    continue
                
                try:
                    # Check if participant is still connected
                    if not hasattr(patient_participant, 'track_publications'):
                        print("[Agent] ⚠️ Periodic check: Patient participant has no track_publications attribute")
                        continue
                    
                    all_tracks = patient_participant.track_publications
                    audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}
                    
                    if len(audio_tracks) == 0:
                        print("[Agent] ⚠️ Periodic check: Patient has no audio tracks")
                        print(f"[Agent]    Patient participant identity: {patient_participant.identity}")
                        print(f"[Agent]    Total tracks: {len(all_tracks)}")
                        print(f"[Agent]    This might mean:")
                        print(f"[Agent]      1. Patient hasn't enabled microphone yet")
                        print(f"[Agent]      2. Patient disconnected")
                        print(f"[Agent]      3. Browser blocked microphone access")
                        continue
                    
                    # Log track status
                    for track_sid, track_pub in audio_tracks.items():
                        print(f"[Agent] 📊 Periodic check: Track {track_sid}")
                        print(f"[Agent]    muted={track_pub.muted}, subscribed={track_pub.subscribed}")
                        if track_pub.muted:
                            print(f"[Agent]    ⚠️ Track is MUTED - patient needs to unmute")
                        if not track_pub.subscribed:
                            print(f"[Agent]    ⚠️ Track is NOT subscribed")
                    
                    for track_sid, track_pub in audio_tracks.items():
                        if not track_pub.subscribed:
                            print(f"[Agent] ⚠️ Periodic check: Track {track_sid} not subscribed")
                            print(f"[Agent]    (Tracks should auto-subscribe via RoomInputOptions)")
                        if track_pub.muted:
                            print(f"[Agent] ⚠️⚠️⚠️ CRITICAL: Patient audio track {track_sid} is MUTED!")
                            print(f"[Agent] ⚠️ Patient microphone is muted - agent cannot hear patient speech")
                            print(f"[Agent] ⚠️ Patient must unmute their microphone in the patient call window")
                            print(f"[Agent] ⚠️ No conversation transcript will be generated while muted")
                            print(f"[Agent] ⚠️ Auto-reports (summary/diagnosis) will NOT trigger without patient speech")
                except Exception as e:
                    print(f"[Agent] Error in periodic audio check: {e}")
        except asyncio.CancelledError:
            print("[Agent] Periodic audio check cancelled")
            raise
    
    # Start periodic audio check
    periodic_check_task = asyncio.create_task(periodic_audio_check())
    print("[Agent] ✓ Started periodic audio subscription check")
    
    # Verify patient has audio track
    if patient_participant:
        # Get all track publications and filter for audio
        try:
            all_tracks = patient_participant.track_publications
            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}
            print(f"[Agent] Patient has {len(audio_tracks)} audio track(s)")
            for track_pub in audio_tracks.values():
                print(f"[Agent]   - Track: {track_pub.sid}, muted: {track_pub.muted}, subscribed: {track_pub.subscribed}")
            if len(audio_tracks) == 0:
                print("[Agent] ⚠️ WARNING: Patient has no audio tracks! Make sure patient's microphone is enabled.")
                print("[Agent] Patient should click 'Start Call Audio' button and enable microphone")
        except AttributeError as e:
            print(f"[Agent] Note: Could not check audio tracks: {e}")
            print("[Agent] This is okay - tracks will be available when patient speaks")
    else:
        print("[Agent] ⚠️ WARNING: No patient participant found!")


if __name__ == "__main__":
    print("[Agent] ========================================")
    print("[Agent] Nurse Portal AI Voice Agent Starting...")
    print("[Agent] ========================================")
    print(f"[Agent] OPENAI_API_KEY set: {bool(OPENAI_API_KEY)}")
    print(f"[Agent] CLAUDE_API_KEY set: {bool(CLAUDE_API_KEY)}")
    print("[Agent] Waiting for job assignments from LiveKit...")
    print("[Agent] ========================================")
    agents.cli.run_app(agents.WorkerOptions(entrypoint_fnc=entrypoint))

```

---

#### Message 31: `assistant`

**Text Block:**

```text
I can see the issue now! There's a **try** block starting around line 2096 that is missing its **except/finally** block. Let me search for where this try block starts:
```

**Tool Use:** `regex_search` (ID: toolu_01CL5iXW4uRnVUTnCW1NUeJ5)

**Arguments:**

```json
{
  "query": "^    try:$",
  "searchIn": "agent/agent.py",
  "includeContext": true,
  "maxResults": 20
}
```

---

#### Message 32: `user`

**Tool Result:** toolu_01CL5iXW4uRnVUTnCW1NUeJ5
**Status:** ✅ Success

**Content:**

```text
Found 6 match(es) in 1 file(s) for "^    try:$":

agent/agent.py:
  Line 59: try:
  Line 407: try:
  Line 841: try:
  Line 1251: try:
  Line 2085: try:
  Line 2350: try:

Use read_file with file path and line numbers to see full context.
```

---

#### Message 33: `assistant`

**Text Block:**

```text
The issue is at line 2085. The problem is that the `try` block was split incorrectly when I added the audio capture setup code. I need to add an `except` block. Let me fix this:
```

**Tool Use:** `apply_diff` (ID: toolu_01KjBXFm46G6n9ssFZqGC9Mg)

**Arguments:**

```json
{
  "path": "agent/agent.py",
  "search": "    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()",
  "replace": "    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()"
}
```

---

#### Message 34: `user`

**Tool Result:** toolu_01KjBXFm46G6n9ssFZqGC9Mg
**Status:** ✅ Success

**Content:**

```text
✅ Applied changes to agent/agent.py
Match type: exact
Line 2085: +0 -0
```

---

#### Message 35: `assistant`

**Text Block:**

```text
Now I need to find where the `room_input_opts` definition is and make sure the try block continues properly:
```

**Tool Use:** `regex_search` (ID: toolu_01Gg2dBM4vTo1sXbPvfq5xTV)

**Arguments:**

```json
{
  "query": "room_input_opts = RoomInputOptions",
  "searchIn": "agent/agent.py",
  "includeContext": true
}
```

---

#### Message 36: `user`

**Tool Result:** toolu_01Gg2dBM4vTo1sXbPvfq5xTV
**Status:** ✅ Success

**Content:**

```text
Found 1 match(es) in 1 file(s) for "room_input_opts = RoomInputOptions":

agent/agent.py:
  Line 2121: room_input_opts = RoomInputOptions(

Use read_file with file path and line numbers to see full context.
```

---

#### Message 37: `assistant`

**Text Block:**

```text
I see the issue - the indentation is wrong. The `room_input_opts` and subsequent code should be inside the `try` block. Let me fix this:
```

**Tool Use:** `apply_diff` (ID: toolu_015XawJ8Z6fUttpNdLfFgY1d)

**Arguments:**

```json
{
  "path": "agent/agent.py",
  "search": "        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()\n    \n    # Configure room input - listen to patient's audio\n    # RoomInputOptions tells the session which participant's audio to process\n    # Verify RealtimeModel is configured correctly\n    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n    print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n    print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n    print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n    print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n    print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")        \n        room_input_opts = RoomInputOptions(\n            participant_identity=participant_identity,\n        )",
  "replace": "        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()\n        \n        # Configure room input - listen to patient's audio\n        # RoomInputOptions tells the session which participant's audio to process\n        # Verify RealtimeModel is configured correctly\n        # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n        print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n        print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n        print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n        print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n        print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")\n        \n        room_input_opts = RoomInputOptions(\n            participant_identity=participant_identity,\n        )"
}
```

---

#### Message 38: `user`

**Tool Result:** toolu_015XawJ8Z6fUttpNdLfFgY1d
**Status:** ✅ Success

**Content:**

```text
✅ Applied changes to agent/agent.py
Match type: exact
Line 2109: +1 -0
```

---

<details>
<summary>Raw JSON (Complete Messages Array)</summary>

```json
[
  {
    "role": "user",
    "content": "File: d:\\office work\\demo\\agent\\agent.py\nLanguage: python\nContext around cursor:\n```python\n\"\"\"\nNurse Portal AI Voice Agent\nUsing OpenAI Realtime API for speech-to-speech (faster, more natural)\n\nDocumentation:\n- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime\n- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/\n\nModes:\n1. AI Mode (default): AI speaks to patient, nurse mic disabled\n2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis\n```\n\nQuestion: See agent.py and I do not know why transcription is not working see logs [Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] ✓✓✓ Post-session-start anti-echo check completed\n[Agent] ⚠️ Post-start verification:\n[Agent]   - RoomInputOptions participant_identity: patient-p3\n[Agent]   - Patient participant identity: patient-p3\n[Agent]   ✅ MATCH - RoomInputOptions correctly configured!\n[Agent] ⚠️ Session audio input verification:\n[Agent]   - Session room: Not set\n[Agent]   - Session agent: Not set\n[Agent]   - Session room_input_options: Not set\n[Agent] ============================================================\n[Agent] 📊 DIAGNOSTIC SUMMARY:\n[Agent]   ✓ Patient participant: patient-p3\n[Agent]   ✓ RoomInputOptions: listening to patient-p3\n[Agent]   ✓ Patient audio tracks: 1\n[Agent]     - TR_AM9YdGDc22zNFH: muted=False, subscribed=True\n[Agent] ============================================================\n[Agent] 🔊 PATIENT INSTRUCTIONS:\n[Agent]   1. Make sure microphone is enabled (not muted)\n[Agent]   2. Speak clearly into microphone\n[Agent]   3. Wait for AI to respond\n[Agent] 🔊 EXPECTED LOGS WHEN PATIENT SPEAKS:\n[Agent]   → 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT\n[Agent]   → 🎤🎤🎤 PATIENT STARTED SPEAKING\n[Agent]   → 🎤🎤🎤 PATIENT STOPPED SPEAKING\n[Agent]   → 🔊 Patient speech detected: '...'\n[Agent] ============================================================\n[Agent] 🔇🔇🔇 Local audio track published TR_AMbrrNjHxTXPAe - immediately preventing echo...\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] Checking patient audio tracks: 1 found\n[Agent] ✓ Track TR_AM9YdGDc22zNFH is already subscribed\n[Agent] ✓ Patient audio track TR_AM9YdGDc22zNFH is NOT muted\n[Agent] 📊 Current transcript: 0 messages\n[Agent] ⚠️ Transcript is empty - waiting for patient to speak...\n[Agent] ⚠️ Summary/diagnosis will only generate after conversation starts\n[Agent] ✓ Started continuous echo prevention task (checks every 1 second)\n[Agent] ✓ Started periodic audio diagnostics (every 10s)\n[Agent] 📢 Initial greeting instruction prepared\n[Agent] ✓ Agent instructions already include greeting guidance\n[Agent] 🔊 Agent will greet patient when patient speaks\n[Agent] The agent's instructions include: greet warmly, introduce yourself, ask how they're feeling\n[Agent] Session running - AI Mode active\n[Agent] - AI speaks to patient, nurse mic disabled\n[Agent] - When nurse takes over: AI listens, generates diagnosis\n[Agent] Patient participant: patient-p3\n[Agent] Listening for patient speech...\n[Agent] ✓✓✓ Started extremely aggressive anti-echo check (every 0.2s)\n[Agent] ✓ Started periodic participant audit (every 5s)\n[Agent] ✓ Started periodic audio subscription check\n[Agent] Patient has 1 audio track(s)\n[Agent]   - Track: TR_AM9YdGDc22zNFH, muted: False, subscribed: True\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #5 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #10 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #15 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #20 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #25 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 📊 Periodic check: Track TR_AM9YdGDc22zNFH\n[Agent]    muted=False, subscribed=True\n[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍\n[Agent] 🔍 Local participant: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 AGENT FOUND: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Audio tracks: 0\n[Agent] 🔍   - Subscribed tracks: 0 (CAUSES ECHO IF > 0)\n[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #30 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #35 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #40 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #45 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #50 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 📊 Periodic check: Track TR_AM9YdGDc22zNFH\n[Agent]    muted=False, subscribed=True\n[Agent] ⚠️ [DIAGNOSTIC] Patient has 1 audio track(s)\n[Agent] ⚠️ [DIAGNOSTIC] Track TR_AM9YdGDc22zNFH: muted=False, subscribed=True\n[Agent] ⚠️ [DIAGNOSTIC] No transcription yet - audio may not be reaching session\n[Agent] ⚠️ [DIAGNOSTIC] Expected events when patient speaks:\n[Agent]      1. 🎵 AUDIO DATA RECEIVED FROM PATIENT\n[Agent]      2. 🎤 PATIENT STARTED SPEAKING\n[Agent]      3. 🎤 PATIENT STOPPED SPEAKING\n[Agent]      4. 🔊 PATIENT SPEECH COMMITTED\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍\n[Agent] 🔍 Local participant: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 AGENT FOUND: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Audio tracks: 0\n[Agent] 🔍   - Subscribed tracks: 0 (CAUSES ECHO IF > 0)\n[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #55 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #60 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #65 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍 Periodic anti-echo check #70 (every 0.2s)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\n[Agent] 🔍 Local participant identity: agent-AJ_TaqNnCAUmHJb\n[Agent] 🔍 Total remote participants: 3\n[Agent] 🔍 Found AGENT participant: agent-AJ_GDbpQ9fTdZvd\n[Agent] 🔍   - Has 0 audio track(s)\n[Agent] 🔍 Found NON-AGENT participant: patient-p3 (1 audio tracks)\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\n[Agent] 🔍 Total agent audio tracks found: 0\n[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): 0\n[Agent] 🔍 Unsubscribed tracks: 0\n[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍 also"
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Looking at your logs, I can see the issue: **the agent is not receiving any audio data from the patient**. The logs show:\n\n- ✅ Patient participant exists (`patient-p3`)\n- ✅ Patient has 1 audio track (`TR_AM9YdGDc22zNFH`)\n- ✅ Track is subscribed and not muted\n- ❌ **But no audio data is being received** (missing the expected logs like `🎵 AUDIO DATA RECEIVED FROM PATIENT`)\n\nLet me examine the agent code to identify the root cause:"
      },
      {
        "type": "tool_use",
        "id": "toolu_012NmTUJ6G8B5pVkRYwVuevT",
        "name": "read_file",
        "input": {
          "path": "d:\\office work\\demo\\agent\\agent.py"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_012NmTUJ6G8B5pVkRYwVuevT",
        "content": "\"\"\"\nNurse Portal AI Voice Agent\nUsing OpenAI Realtime API for speech-to-speech (faster, more natural)\n\nDocumentation:\n- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime\n- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/\n\nModes:\n1. AI Mode (default): AI speaks to patient, nurse mic disabled\n2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis\n\nConfiguration:\n- Model: gpt-4o-realtime-preview (OpenAI Realtime API)\n- Voice: shimmer (natural English voice)\n- Instructions: Set via Agent class (not RealtimeModel)\n- VAD: Silero for voice activity detection\n\"\"\"\n\nfrom dotenv import load_dotenv\nimport os\nimport json\nimport asyncio\nimport httpx\nimport time\nimport io\nimport wave\nfrom typing import Optional\n\nfrom livekit import agents, rtc\nfrom livekit.agents import AgentSession, Agent, RoomInputOptions\nfrom livekit.plugins import openai as livekit_openai, silero\nimport openai  # Direct OpenAI client for Whisper API\n\nload_dotenv(\".env.local\")\n\nCLAUDE_API_KEY = os.getenv(\"CLAUDE_API_KEY\")\nOPENAI_API_KEY = os.getenv(\"OPENAI_API_KEY\")\n\n# Check for required API keys\nif not OPENAI_API_KEY:\n    print(\"[Agent] WARNING: OPENAI_API_KEY not set! Agent will not be able to respond.\")\n    print(\"[Agent] Please set OPENAI_API_KEY in your .env.local file\")\n\n# Initialize OpenAI client for Whisper transcription\nopenai_client = None\nif OPENAI_API_KEY:\n    openai_client = openai.AsyncOpenAI(api_key=OPENAI_API_KEY)\n    print(\"[Agent] ✓ OpenAI client initialized for Whisper transcription\")\nelse:\n    print(\"[Agent] ⚠️ OpenAI client not initialized - Whisper transcription will not work\")\n\nasync def _generate_json_with_openai(system_prompt: str, user_content: str, *, model: str = \"gpt-4o-mini\", max_tokens: int = 1024) -> dict | None:\n    \"\"\"Generate a JSON object using OpenAI Chat Completions (fallback when Claude is not available).\"\"\"\n    if not OPENAI_API_KEY:\n        print(\"[Agent] OPENAI_API_KEY not set, cannot use OpenAI fallback for JSON generation\")\n        return None\n\n    try:\n        async with httpx.AsyncClient() as client:\n            resp = await client.post(\n                \"https://api.openai.com/v1/chat/completions\",\n                headers={\n                    \"Authorization\": f\"Bearer {OPENAI_API_KEY}\",\n                    \"Content-Type\": \"application/json\",\n                },\n                json={\n                    \"model\": model,\n                    \"messages\": [\n                        {\"role\": \"system\", \"content\": system_prompt},\n                        {\"role\": \"user\", \"content\": user_content},\n                    ],\n                    \"response_format\": {\"type\": \"json_object\"},\n                    \"temperature\": 0.2,\n                    \"max_tokens\": max_tokens,\n                },\n                timeout=30.0,\n            )\n            data = resp.json()\n            content = (\n                data.get(\"choices\", [{}])[0]\n                .get(\"message\", {})\n                .get(\"content\")\n            )\n            if content:\n                return json.loads(content)\n    except Exception as e:\n        print(f\"[Agent] OpenAI JSON fallback error: {e}\")\n\n    return None\n\n\n# ---------- Claude helper for differential diagnosis ----------\n\nasync def generate_differential_diagnosis(transcript: list[str], patient_data: dict) -> dict | None:\n    \"\"\"Call Claude to generate differential diagnosis based on symptoms.\"\"\"\n    if not CLAUDE_API_KEY and not OPENAI_API_KEY:\n        print(\"[Agent] No Claude/OpenAI key available, skipping differential diagnosis\")\n        return None\n\n    system_prompt = \"\"\"You are a clinical decision support assistant.\nBased on the patient's symptoms, medical history, and vitals, generate a differential diagnosis.\n\nReturn ONLY valid JSON in this exact schema:\n{\n  \"identified_symptoms\": [\"symptom1\", \"symptom2\"],\n  \"differential_diagnosis\": [\n    {\n      \"condition\": \"Condition Name\",\n      \"probability\": \"high/medium/low\",\n      \"reasoning\": \"Brief explanation why this condition is considered\",\n      \"red_flags\": [\"any urgent warning signs\"]\n    }\n  ],\n  \"recommended_tests\": [\"test1\", \"test2\"],\n  \"urgency_level\": \"routine/urgent/emergent\",\n  \"clinical_notes\": \"Brief note for the nurse\"\n}\n\nConsider:\n- Patient's age and existing conditions\n- Current medications (drug interactions)\n- Known allergies\n- Current vitals (abnormalities)\n- Symptom onset and progression\n- Red flags requiring immediate attention\n\nList up to 5 most likely conditions in order of probability.\"\"\"\n\n    user_content = f\"\"\"\n=== PATIENT DATA ===\nName: {patient_data.get('patientName', 'Unknown')}\nAge: {patient_data.get('patientAge', 'Unknown')}\nKnown Conditions: {', '.join(patient_data.get('conditions', [])) or 'None'}\n\n=== CURRENT VITALS ===\nBlood Pressure: {patient_data.get('vitals', {}).get('bp', 'N/A')} mmHg\nBlood Sugar: {patient_data.get('vitals', {}).get('sugar', 'N/A')} mg/dL\nHeart Rate: {patient_data.get('vitals', {}).get('heartRate', 'N/A')} bpm\nSpO2: {patient_data.get('vitals', {}).get('spo2', 'N/A')}%\n\n=== MEDICAL HISTORY ===\nMedications: {', '.join(patient_data.get('medicalHistory', {}).get('medications', [])) or 'None'}\nAllergies: {', '.join(patient_data.get('medicalHistory', {}).get('allergies', [])) or 'None'}\nPrevious Notes: {patient_data.get('medicalHistory', {}).get('notes', 'None')}\n\n=== CONVERSATION TRANSCRIPT ===\n{chr(10).join(transcript)}\n\nBased on the symptoms discussed in the conversation, provide a differential diagnosis.\n\"\"\"\n\n    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.\n    if CLAUDE_API_KEY:\n        try:\n            async with httpx.AsyncClient() as client:\n                resp = await client.post(\n                    \"https://api.anthropic.com/v1/messages\",\n                    headers={\n                        \"x-api-key\": CLAUDE_API_KEY,\n                        \"content-type\": \"application/json\",\n                        \"anthropic-version\": \"2023-06-01\",\n                    },\n                    json={\n                        \"model\": \"claude-sonnet-4-20250514\",\n                        \"max_tokens\": 1024,\n                        \"system\": system_prompt,\n                        \"messages\": [{\"role\": \"user\", \"content\": user_content}],\n                    },\n                    timeout=30.0,\n                )\n                data = resp.json()\n                text_block = next((c for c in data.get(\"content\", []) if c.get(\"type\") == \"text\"), None)\n                if text_block and text_block.get(\"text\"):\n                    return json.loads(text_block[\"text\"])\n        except Exception as e:\n            print(f\"[Agent] Differential diagnosis error (Claude): {e}\")\n\n    # OpenAI fallback\n    return await _generate_json_with_openai(system_prompt, user_content, model=\"gpt-4o-mini\", max_tokens=1200)\n\n    return None\n\n\n# ---------- Claude helper for structured summary ----------\n\nasync def build_summary_with_claude(transcript: list[str], patient_data: dict) -> dict | None:\n    \"\"\"Call Claude to generate a structured symptom summary.\"\"\"\n    if not CLAUDE_API_KEY and not OPENAI_API_KEY:\n        print(\"[Agent] No Claude/OpenAI key available, skipping summary\")\n        return None\n\n    system_prompt = \"\"\"\nYou are a clinical symptom-collection assistant.\nReturn ONLY valid JSON in this schema, no extra keys or comments:\n{\n  \"chief_complaint\": \"\",\n  \"symptoms\": [],\n  \"onset\": \"\",\n  \"severity\": \"\",\n  \"risk_flags\": [],\n  \"recommended_attention\": \"\"\n}\n\"\"\"\n\n    user_content = f\"\"\"\nPatient Data: {json.dumps(patient_data)}\n\nTranscript:\n{chr(10).join(transcript)}\n\"\"\"\n\n    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.\n    if CLAUDE_API_KEY:\n        try:\n            async with httpx.AsyncClient() as client:\n                resp = await client.post(\n                    \"https://api.anthropic.com/v1/messages\",\n                    headers={\n                        \"x-api-key\": CLAUDE_API_KEY,\n                        \"content-type\": \"application/json\",\n                        \"anthropic-version\": \"2023-06-01\",\n                    },\n                    json={\n                        \"model\": \"claude-sonnet-4-20250514\",\n                        \"max_tokens\": 512,\n                        \"system\": system_prompt,\n                        \"messages\": [{\"role\": \"user\", \"content\": user_content}],\n                    },\n                    timeout=30.0,\n                )\n                data = resp.json()\n                text_block = next((c for c in data.get(\"content\", []) if c.get(\"type\") == \"text\"), None)\n                if text_block and text_block.get(\"text\"):\n                    return json.loads(text_block[\"text\"])\n        except Exception as e:\n            print(f\"[Agent] Claude summary error (Claude): {e}\")\n\n    # OpenAI fallback\n    return await _generate_json_with_openai(system_prompt, user_content, model=\"gpt-4o-mini\", max_tokens=700)\n\n    return None\n\n\n# ---------- Build context-aware instructions ----------\n\ndef build_agent_instructions(patient_data: dict) -> str:\n    \"\"\"Build dynamic instructions with patient context.\"\"\"\n    \n    name = patient_data.get(\"patientName\", \"the patient\")\n    age = patient_data.get(\"patientAge\", \"unknown\")\n    conditions = patient_data.get(\"conditions\", [])\n    vitals = patient_data.get(\"vitals\", {})\n    history = patient_data.get(\"medicalHistory\", {})\n    \n    # Format conditions\n    conditions_str = \", \".join(conditions) if conditions else \"None recorded\"\n    \n    # Format vitals\n    vitals_str = f\"\"\"\n    - Blood Pressure: {vitals.get('bp', 'N/A')} mmHg\n    - Blood Sugar: {vitals.get('sugar', 'N/A')} mg/dL\n    - Heart Rate: {vitals.get('heartRate', 'N/A')} bpm\n    - SpO2: {vitals.get('spo2', 'N/A')}%\"\"\"\n    \n    # Format medical history\n    medications = history.get(\"medications\", [])\n    medications_str = \", \".join(medications) if medications else \"None\"\n    \n    allergies = history.get(\"allergies\", [])\n    allergies_str = \", \".join(allergies) if allergies else \"None known\"\n    \n    last_visit = history.get(\"lastVisit\", \"Unknown\")\n    notes = history.get(\"notes\", \"No notes available\")\n    \n    instructions = f\"\"\"You are a clinical symptom-collection assistant for a nurse portal.\n\nCRITICAL LANGUAGE REQUIREMENT: You MUST speak ONLY in English. All your responses must be in clear, natural English. Do not use any other language.\n\n=== PATIENT INFORMATION ===\nName: {name}\nAge: {age} years old\nKnown Conditions: {conditions_str}\n\n=== CURRENT VITALS ===\n{vitals_str}\n\n=== MEDICAL HISTORY ===\nLast Visit: {last_visit}\nCurrent Medications: {medications_str}\nKnown Allergies: {allergies_str}\nPrevious Notes: {notes}\n\n=== YOUR ROLE ===\n1. ALWAYS speak in English only. Never switch languages.\n2. You have full access to the patient's medical history shown above.\n3. Reference their existing conditions and medications when relevant.\n4. Be aware of their allergies when discussing any treatments.\n5. Ask focused questions to understand their CURRENT symptoms.\n6. Compare new symptoms with their known conditions.\n7. Do NOT diagnose or prescribe - you are collecting information for the nurse.\n8. Be empathetic but efficient.\n9. Keep responses brief and conversational.\n10. Pause immediately if the nurse takes over.\n11. Your responses should be natural speech without formatting, emojis, or special characters.\n12. If the patient is silent or muted, wait patiently. Do not fill silence with unnecessary speech.\n\nRemember: You already know their history. Start by acknowledging them and asking about their current concerns. SPEAK ONLY IN ENGLISH.\"\"\"\n\n    return instructions\n\n\ndef build_initial_greeting(patient_data: dict) -> str:\n    \"\"\"Build a personalized initial greeting based on patient data.\"\"\"\n    \n    name = patient_data.get(\"patientName\", \"there\")\n    conditions = patient_data.get(\"conditions\", [])\n    history = patient_data.get(\"medicalHistory\", {})\n    last_visit = history.get(\"lastVisit\", None)\n    \n    # Build context-aware greeting instructions - MUST BE IN ENGLISH\n    greeting = \"SPEAK IN ENGLISH ONLY. \"\n    greeting += f\"Greet {name} warmly by name in English. \"\n    greeting += \"Introduce yourself as the AI assistant helping the nurse today. \"\n    \n    if last_visit:\n        greeting += f\"Mention that you can see their last visit was on {last_visit}. \"\n    \n    if conditions:\n        condition_mention = conditions[0] if len(conditions) == 1 else \"their conditions\"\n        greeting += f\"Acknowledge that you're aware of their medical history including {condition_mention}. \"\n    \n    greeting += \"Ask what brings them in today or how they're feeling. \"\n    greeting += \"Keep it warm but brief - one or two sentences max. Remember: ENGLISH ONLY.\"\n    \n    return greeting\n\n\n# ---------- Nurse Assistant Agent ----------\n\nclass NurseAssistant(Agent):\n    def __init__(self, patient_data: dict) -> None:\n        # Build context-aware instructions with patient data\n        instructions = build_agent_instructions(patient_data)\n        \n        super().__init__(instructions=instructions)\n        \n        self.transcript: list[str] = []\n        self.patient_data: dict = patient_data\n        self.paused: bool = False  # True when nurse has taken over\n        self.nurse_speaking: bool = False  # For auto-silence feature\n        self.last_diagnosis_count: int = 0\n        self.diagnosis_in_progress: bool = False\n        self.takeover_transcript_start: int = 0  # Track where nurse takeover started\n        self.last_summary_count: int = 0\n        self.summary_in_progress: bool = False\n        self.last_report_ts: float = 0.0\n\n\n# ---------- Agent Entrypoint ----------\n\nasync def entrypoint(ctx: agents.JobContext):\n    \"\"\"Main agent session handler using OpenAI Realtime API.\"\"\"\n    print(f\"[Agent] ===== ENTRYPOINT CALLED =====\")\n    # IMPORTANT: Connect to the room as the very first async operation.\n    # LiveKit expects job_ctx.connect() to be called promptly.\n    # Use SUBSCRIBE_NONE to prevent subscribing to all audio (including other agents)\n    # We'll manually subscribe only to patient/nurse audio\n    await ctx.connect(auto_subscribe=agents.AutoSubscribe.SUBSCRIBE_NONE)\n    print(f\"[Agent] ✓ Connected to room: {ctx.room.name}\")\n    print(f\"[Agent] ⚠️ Using SUBSCRIBE_NONE to prevent subscribing to agent audio (prevents echo)\")\n\n\n    # --- Prevent double agent: check for existing agent participants ---\n    # IMPORTANT: Only check for speaking agents, not transcription-only services\n    # Transcription models don't create speaking participants, so they're safe\n    local_participant = getattr(ctx.room, \"local_participant\", None)\n    my_identity = local_participant.identity if local_participant else None\n    print(f\"[Agent] 🔍 Checking for existing agents. My identity: {my_identity}\")\n    print(f\"[Agent] 🔍 Remote participants: {[p.identity for p in ctx.room.remote_participants.values()]}\")\n    \n    # Only check for agents that can SPEAK (not transcription-only services)\n    # Look for participants with \"agent\" in identity that are NOT transcription services\n    agent_participants = []\n    for p in ctx.room.remote_participants.values():\n        if not p.identity:\n            continue\n        # Skip if it's our own identity\n        if my_identity and p.identity == my_identity:\n            continue\n        # Check if it's an agent (but not a transcription-only service)\n        identity_lower = p.identity.lower()\n        if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n            agent_participants.append(p)\n            print(f\"[Agent] 🔍 Found potential agent: {p.identity}\")\n    \n    if agent_participants:\n        print(\"[Agent] ❌ Another speaking agent participant is already present in the room! Only one agent instance is allowed.\")\n        print(f\"[Agent] Found agent(s): {[p.identity for p in agent_participants]}\")\n        print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n        # Gracefully exit by raising SystemExit (allows cleanup)\n        raise SystemExit(\"Double agent detected - exiting to prevent double voice\")\n    else:\n        print(\"[Agent] ✅ No conflicting agents found. Proceeding with agent initialization.\")\n\n    # Safe room diagnostics after connection\n    try:\n        # Room.sid might be a property or coroutine, handle both cases\n        room_sid = ctx.room.name  # Use room name instead of sid to avoid coroutine issue\n    except Exception as e:\n        room_sid = f\"<error reading room name: {e}>\"\n    print(f\"[Agent] Room Name: {room_sid}\")\n    print(f\"[Agent] Current participants: {[p.identity for p in ctx.room.remote_participants.values()]}\")\n\n    # Set agent identity to be easily identifiable\n    local_participant = getattr(ctx.room, \"local_participant\", None)\n    \n    # CRITICAL: Log all participants and their audio tracks to debug double voice\n    print(f\"[Agent] 🔍🔍🔍 INITIAL PARTICIPANT AUDIO TRACK AUDIT 🔍🔍🔍\")\n    print(f\"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}\")\n    for participant in ctx.room.remote_participants.values():\n        if not participant or not participant.identity:\n            continue\n        audio_tracks = {\n            k: v for k, v in participant.track_publications.items() \n            if v.kind == rtc.TrackKind.KIND_AUDIO\n        }\n        is_agent = \"agent\" in participant.identity.lower()\n        print(f\"[Agent] 🔍 Participant: {participant.identity} (Agent: {is_agent})\")\n        print(f\"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}\")\n        for track_sid, track_pub in audio_tracks.items():\n            subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed if hasattr(track_pub, 'subscribed') else 'N/A'\n            print(f\"[Agent] 🔍   - Track {track_sid}: subscribed={subscribed}, muted={track_pub.muted}\")\n    print(f\"[Agent] 🔍🔍🔍 END INITIAL AUDIT 🔍🔍🔍\")\n    if local_participant:\n        agent_identity = local_participant.identity\n        print(f\"[Agent] Local participant identity: {agent_identity}\")\n        print(f\"[Agent] Agent should be visible as: {agent_identity}\")\n        # Make sure agent is visible by setting metadata (best-effort)\n        try:\n            await local_participant.set_metadata(\"AI Assistant\")\n            print(\"[Agent] ✓ Set agent metadata for visibility\")\n        except Exception as e:\n            print(f\"[Agent] Note: Could not set metadata: {e}\")\n        \n        # CRITICAL: Unsubscribe from agent's own audio tracks to prevent echo/feedback\n        # The agent should NOT listen to its own voice output\n        # This will be called immediately and also periodically\n        try:\n            agent_audio_tracks = {\n                k: v for k, v in local_participant.track_publications.items() \n                if v.kind == rtc.TrackKind.KIND_AUDIO\n            }\n            for track_sid, track_pub in agent_audio_tracks.items():\n                # LocalTrackPublication doesn't have 'subscribed' - skip local tracks\n                if hasattr(track_pub, 'subscribed') and track_pub.subscribed:\n                    try:\n                        if hasattr(track_pub, 'set_subscribed'):\n                            result = track_pub.set_subscribed(False)\n                            # If it returns a coroutine, await it; otherwise it's synchronous\n                            if result is not None:\n                                try:\n                                    await result\n                                except TypeError:\n                                    # Not awaitable, that's fine - it's synchronous\n                                    pass\n                            print(f\"[Agent] 🔇🔇🔇 Initial: Unsubscribed from own audio track {track_sid} to prevent echo\")\n                    except Exception:\n                        # Silently handle errors\n                        pass\n        except Exception as e:\n            print(f\"[Agent] Note: Could not unsubscribe from own audio tracks: {e}\")\n    else:\n        print(\"[Agent] ⚠️ WARNING: No local participant after connect!\")\n\n    # Load full patient data from room metadata\n    patient_data = {\n        \"patientName\": \"Patient\",\n        \"patientAge\": 0,\n        \"conditions\": [],\n        \"vitals\": {\"bp\": 0, \"sugar\": 0, \"heartRate\": 0, \"spo2\": 0},\n        \"medicalHistory\": {\n            \"lastVisit\": \"\",\n            \"medications\": [],\n            \"allergies\": [],\n            \"notes\": \"\"\n        }\n    }\n    \n    if ctx.room.metadata:\n        try:\n            meta = json.loads(ctx.room.metadata)\n            # Update with available data\n            if \"patientName\" in meta:\n                patient_data[\"patientName\"] = meta[\"patientName\"]\n            if \"patientAge\" in meta:\n                patient_data[\"patientAge\"] = meta[\"patientAge\"]\n            if \"conditions\" in meta:\n                patient_data[\"conditions\"] = meta[\"conditions\"]\n            if \"vitals\" in meta:\n                patient_data[\"vitals\"] = meta[\"vitals\"]\n            if \"medicalHistory\" in meta:\n                patient_data[\"medicalHistory\"] = meta[\"medicalHistory\"]\n            \n            print(f\"[Agent] Loaded patient data: {patient_data['patientName']}, age {patient_data['patientAge']}\")\n            print(f\"[Agent] Conditions: {patient_data['conditions']}\")\n            print(f\"[Agent] Vitals: {patient_data['vitals']}\")\n            print(f\"[Agent] Medications: {patient_data['medicalHistory'].get('medications', [])}\")\n        except json.JSONDecodeError:\n            print(\"[Agent] Failed to parse room metadata\")\n\n    # Create agent with patient context\n    agent = NurseAssistant(patient_data)\n\n    # Function to generate and send structured summary (during call and at end)\n    async def send_summary(reason: str = \"auto\"):\n        \"\"\"Generate and send a structured symptom summary.\"\"\"\n        if agent.summary_in_progress:\n            print(f\"[Agent] ⏸️ Summary already in progress, skipping\")\n            return\n        if len(agent.transcript) < 2:\n            print(f\"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping summary\")\n            return\n\n        agent.summary_in_progress = True\n        print(f\"[Agent] 🔄 Generating symptom summary (reason: {reason})...\")\n        print(f\"[Agent] Transcript length: {len(agent.transcript)}\")\n\n        summary = await build_summary_with_claude(agent.transcript, agent.patient_data)\n\n        if not summary:\n            print(\"[Agent] ⚠️ Summary generation returned None/empty\")\n            agent.summary_in_progress = False\n            return\n            \n        if not ctx.room.local_participant:\n            print(\"[Agent] ⚠️ No local participant, cannot publish\")\n            agent.summary_in_progress = False\n            return\n\n        payload = json.dumps({\n            \"type\": \"ai_summary\",\n            \"summary\": summary,\n            \"reason\": reason,\n            \"is_partial\": reason != \"final\",\n        }).encode(\"utf-8\")\n        \n        print(f\"[Agent] 📤 Publishing ai_summary payload ({len(payload)} bytes)\")\n        try:\n            # Try with topic parameter\n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=True,\n                topic=\"lk-chat\"\n            )\n            print(f\"[Agent] ✅ Published ai_summary to room (topic: lk-chat, reason: {reason})\")\n            print(f\"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error publishing summary: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            # Try without topic as fallback\n            try:\n                await ctx.room.local_participant.publish_data(payload, reliable=True)\n                print(\"[Agent] ✅ Published ai_summary without topic (fallback)\")\n            except Exception as e2:\n                print(f\"[Agent] ❌ Fallback publish also failed: {e2}\")\n\n        agent.summary_in_progress = False\n        agent.last_summary_count = len(agent.transcript)\n\n    # Function to generate and send differential diagnosis\n    async def send_diagnosis(reason: str = \"auto\"):\n        \"\"\"Generate and send differential diagnosis.\"\"\"\n        if agent.diagnosis_in_progress:\n            print(f\"[Agent] ⏸️ Diagnosis already in progress, skipping\")\n            return\n        \n        if len(agent.transcript) < 2:\n            print(f\"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping diagnosis\")\n            return\n            \n        agent.diagnosis_in_progress = True\n        print(f\"[Agent] 🔄 Generating differential diagnosis (reason: {reason})...\")\n        print(f\"[Agent] Transcript length: {len(agent.transcript)}\")\n        \n        diagnosis = await generate_differential_diagnosis(\n            agent.transcript,\n            agent.patient_data,\n        )\n        \n        if not diagnosis:\n            print(\"[Agent] ⚠️ Diagnosis generation returned None/empty\")\n            agent.diagnosis_in_progress = False\n            return\n            \n        if not ctx.room.local_participant:\n            print(\"[Agent] ⚠️ No local participant, cannot publish\")\n            agent.diagnosis_in_progress = False\n            return\n        \n        payload = json.dumps({\n            \"type\": \"differential_diagnosis\",\n            \"diagnosis\": diagnosis,\n            \"reason\": reason\n        }).encode(\"utf-8\")\n        \n        print(f\"[Agent] 📤 Publishing differential_diagnosis payload ({len(payload)} bytes)\")\n        try:\n            # Try with topic parameter\n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=True,\n                topic=\"lk-chat\"\n            )\n            dx_list = diagnosis.get('differential_diagnosis', [])\n            print(f\"[Agent] ✅ Sent differential diagnosis: {len(dx_list)} conditions (topic: lk-chat, reason: {reason})\")\n            \n            # Log the diagnosis\n            for i, dx in enumerate(dx_list[:3]):\n                print(f\"[Agent]   {i+1}. {dx.get('condition')} ({dx.get('probability')})\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error publishing diagnosis: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            # Try without topic as fallback\n            try:\n                await ctx.room.local_participant.publish_data(payload, reliable=True)\n                print(\"[Agent] ✅ Published differential_diagnosis without topic (fallback)\")\n            except Exception as e2:\n                print(f\"[Agent] ❌ Fallback publish also failed: {e2}\")\n        \n        agent.diagnosis_in_progress = False\n        agent.last_diagnosis_count = len(agent.transcript)\n\n    # Function to check if we should auto-generate in-call reports (summary + diagnosis)\n    async def check_auto_reports():\n        \"\"\"Auto-send summary + differential diagnosis during the call when enough Q&A is collected.\"\"\"\n        print(f\"[Agent] 🔍 ===== AUTO-REPORT CHECK STARTED =====\")\n        \n        if agent.paused:\n            print(\"[Agent] ⏸️ Auto-report check skipped (agent paused)\")\n            return\n\n        # Require some Q&A first (prevents firing too early)\n        patient_messages = [t for t in agent.transcript if t.startswith(\"PATIENT:\")]\n        ai_messages = [t for t in agent.transcript if t.startswith(\"AI:\")]\n        \n        print(f\"[Agent] 📊 Stats: {len(patient_messages)} patient msgs, {len(ai_messages)} AI msgs, {len(agent.transcript)} total\")\n        print(f\"[Agent] 📊 Last report time: {agent.last_report_ts} (current: {time.time()})\")\n        print(f\"[Agent] 📊 Last summary count: {agent.last_summary_count}, Last diagnosis count: {agent.last_diagnosis_count}\")\n        \n        if len(patient_messages) < 2 or len(ai_messages) < 1:\n            print(f\"[Agent] ⏸️ Auto-report check: Not enough Q&A yet (need 2+ patient, 1+ AI)\")\n            print(f\"[Agent]    Current: {len(patient_messages)} patient, {len(ai_messages)} AI\")\n            return\n\n        # Minimum transcript size before we start reporting\n        current_count = len(agent.transcript)\n        if current_count < 6:\n            print(f\"[Agent] ⏸️ Auto-report check: Transcript too short ({current_count} < 6)\")\n            return\n\n        # Cooldown so we don't spam nurse / APIs\n        now = time.time()\n        time_since_last = now - agent.last_report_ts\n        if time_since_last < 20:\n            print(f\"[Agent] ⏸️ Auto-report check: Cooldown active ({time_since_last:.1f}s < 20s)\")\n            return\n\n        # Only send if there are meaningful new messages since last report\n        last_any = min(agent.last_summary_count if agent.last_summary_count is not None else current_count, \n                      agent.last_diagnosis_count if agent.last_diagnosis_count is not None else current_count)\n        new_messages = current_count - last_any\n        if new_messages <= 2:\n            print(f\"[Agent] ⏸️ Auto-report check: Not enough new messages ({new_messages} <= 2)\")\n            print(f\"[Agent]    Last report was at count {last_any}, current is {current_count}\")\n            return\n\n        agent.last_report_ts = now\n        print(\"[Agent] ✅✅✅ AUTO-REPORT TRIGGER REACHED ✅✅✅\")\n        print(f\"[Agent]   Transcript: {current_count} messages, {len(patient_messages)} from patient\")\n        print(f\"[Agent]   New messages since last report: {new_messages}\")\n        print(f\"[Agent]   Calling send_summary() and send_diagnosis()...\")\n        \n        try:\n            await asyncio.gather(\n                send_summary(\"auto\"),\n                send_diagnosis(\"auto\"),\n            )\n            print(\"[Agent] ✅✅✅ AUTO-REPORT COMPLETE ✅✅✅\")\n        except Exception as e:\n            print(f\"[Agent] ❌❌❌ AUTO-REPORT ERROR: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n\n    # Handle data messages from the nurse\n    async def process_data(data: rtc.DataPacket):\n        \"\"\"Async helper to process incoming data messages.\"\"\"\n        try:\n            msg_text = data.data.decode(\"utf-8\")\n            print(f\"[Agent] 📨📨📨 RECEIVED DATA MESSAGE FROM NURSE 📨📨📨\")\n            print(f\"[Agent] 📨 Raw message: {msg_text}\")\n            msg = json.loads(msg_text)\n            print(f\"[Agent] 📨 Parsed - type: '{msg.get('type')}', role: '{msg.get('role')}'\")\n\n            if msg.get(\"type\") == \"ai_control\" and msg.get(\"role\") == \"nurse\":\n                was_paused = agent.paused\n                agent.paused = msg.get(\"paused\", False)\n                print(f\"[Agent] Nurse control – paused: {agent.paused}\")\n                \n                if agent.paused and not was_paused:\n                    # Nurse just took over - stop AI speaking\n                    session.interrupt()\n                    agent.takeover_transcript_start = len(agent.transcript)\n                    print(\"[Agent] Nurse took over - AI will listen silently\")\n                    \n                elif not agent.paused and was_paused:\n                    # Nurse returning control to AI - generate diagnosis from conversation\n                    print(\"[Agent] Nurse returning control - generating diagnosis from conversation\")\n                    # Check if there was meaningful conversation during takeover\n                    if len(agent.transcript) > agent.takeover_transcript_start:\n                        await send_diagnosis(\"nurse_return\")\n\n            if msg.get(\"type\") == \"nurse_speaking\" and msg.get(\"role\") == \"nurse\":\n                agent.nurse_speaking = msg.get(\"nurse_speaking\", False)\n                print(f\"[Agent] Nurse speaking (auto-silence): {agent.nurse_speaking}\")\n                if agent.nurse_speaking:\n                    session.interrupt()\n\n            if msg.get(\"type\") == \"nurse_speech\" and msg.get(\"role\") == \"nurse\":\n                # Receive nurse speech transcript (for when nurse is talking to patient)\n                nurse_text = msg.get(\"text\", \"\")\n                if nurse_text and agent.paused:\n                    agent.transcript.append(f\"NURSE: {nurse_text}\")\n                    print(f\"[Agent] Nurse: {nurse_text}\")\n\n            if msg.get(\"type\") == \"request_diagnosis\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] Manual diagnosis request from nurse\")\n                await send_diagnosis(\"manual_request\")\n\n            if msg.get(\"type\") == \"request_summary\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] Manual summary request from nurse\")\n                await send_summary(\"manual_request\")\n\n            if msg.get(\"type\") == \"request_reports\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] 🔔 Manual request: summary + diagnosis\")\n                print(f\"[Agent] Current transcript length: {len(agent.transcript)}\")\n                print(f\"[Agent] Transcript: {agent.transcript}\")\n                await asyncio.gather(\n                    send_summary(\"manual_request\"),\n                    send_diagnosis(\"manual_request\"),\n                )\n            \n            # TEST: Force trigger auto-reports (for debugging)\n            if msg.get(\"type\") == \"test_reports\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] 🧪 TEST: Forcing auto-report trigger\")\n                agent.last_report_ts = 0  # Reset cooldown\n                await check_auto_reports()\n\n            if msg.get(\"type\") == \"end_call\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] 🔴🔴🔴 END CALL REQUESTED 🔴🔴🔴\")\n                print(f\"[Agent] 📊 Current transcript length: {len(agent.transcript)}\")\n                print(f\"[Agent] 📊 Transcript content:\")\n                for i, line in enumerate(agent.transcript, 1):\n                    print(f\"[Agent]   {i}. {line}\")\n                \n                # Always generate reports on end_call, even if transcript is short\n                if len(agent.transcript) > 0:\n                    print(\"[Agent] 🔄 Generating final summary and diagnosis from transcript...\")\n                    summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)\n                    diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)\n                    \n                    summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)\n                    \n                    print(f\"[Agent] 📊 Summary generated: {summary is not None}\")\n                    print(f\"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}\")\n                    \n                    if ctx.room.local_participant:\n                        if summary:\n                            payload = json.dumps({\n                                \"type\": \"ai_summary\",\n                                \"summary\": summary,\n                                \"reason\": \"final\",\n                                \"is_partial\": False,\n                            }).encode(\"utf-8\")\n                            print(f\"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes)...\")\n                            await ctx.room.local_participant.publish_data(\n                                payload,\n                                topic=\"lk-chat\",\n                                reliable=True\n                            )\n                            print(\"[Agent] ✅✅✅ Published final ai_summary to room (topic: lk-chat) ✅✅✅\")\n                            print(f\"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}\")\n                        else:\n                            print(\"[Agent] ⚠️ Summary generation returned None - skipping\")\n                        \n                        if final_diagnosis:\n                            payload = json.dumps({\n                                \"type\": \"differential_diagnosis\",\n                                \"diagnosis\": final_diagnosis,\n                                \"is_final\": True\n                            }).encode(\"utf-8\")\n                            print(f\"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes)...\")\n                            await ctx.room.local_participant.publish_data(\n                                payload,\n                                topic=\"lk-chat\",\n                                reliable=True\n                            )\n                            print(\"[Agent] ✅✅✅ Published final differential_diagnosis to room (topic: lk-chat) ✅✅✅\")\n                            dx_list = final_diagnosis.get('differential_diagnosis', [])\n                            print(f\"[Agent] Diagnosis contains {len(dx_list)} conditions\")\n                        else:\n                            print(\"[Agent] ⚠️ Diagnosis generation returned None - skipping\")\n                    else:\n                        print(\"[Agent] ⚠️ No local participant - cannot publish reports\")\n                else:\n                    print(\"[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate summary/diagnosis\")\n                    print(\"[Agent] ⚠️ No conversation was captured during the call\")\n                    print(\"[Agent] ⚠️ This usually means:\")\n                    print(\"[Agent]   1. Patient didn't speak, OR\")\n                    print(\"[Agent]   2. Speech wasn't detected/transcribed, OR\")\n                    print(\"[Agent]   3. Audio wasn't reaching the agent\")\n                        \n        except Exception as e:\n            print(f\"[Agent] Data message error: {e}\")\n\n    @ctx.room.on(\"data_received\")\n    def handle_data(data: rtc.DataPacket):\n        \"\"\"Sync callback that spawns an async task.\"\"\"\n        asyncio.create_task(process_data(data))\n\n    # Use OpenAI Realtime API for speech-to-speech\n    # Reference: https://platform.openai.com/docs/guides/realtime\n    # Instructions are set on the Agent class, not on RealtimeModel\n    if not OPENAI_API_KEY:\n        print(\"[Agent] ERROR: OPENAI_API_KEY not set. Cannot create RealtimeModel.\")\n        print(\"[Agent] Please set OPENAI_API_KEY in your .env.local file\")\n        return\n    \n    try:\n        # Create RealtimeModel according to OpenAI Realtime API docs\n        # Model options: \"gpt-4o-realtime-preview\" or \"gpt-4o-realtime\" (when available)\n        # Voice options: alloy, echo, fable, onyx, nova, shimmer\n        # Temperature: 0.0-2.0 (default: 1.0)\n        # IMPORTANT: OpenAI Realtime API requires input_audio_transcription for transcription\n        # Unlike regular STT models, Realtime Model needs explicit transcription configuration\n        # Reference: https://platform.openai.com/docs/guides/realtime#input-audio-transcription\n        # The input_audio_transcription parameter should NOT create a separate agent participant\n        # It's just a configuration parameter for the transcription model to use\n        print(\"[Agent] 📝 Creating RealtimeModel with transcription enabled\")\n        print(\"[Agent] 📝 OpenAI Realtime API requires input_audio_transcription parameter for transcription\")\n        \n        realtime_model = None\n        transcription_configured = False\n        \n        # CRITICAL: Do NOT use input_audio_transcription parameter\n        # It causes LiveKit's plugin to create a second agent participant (bug)\n        # According to LiveKit docs, transcription should work automatically with AgentSession\n        # Let's test if transcription works without this parameter\n        print(\"[Agent] ⚠️ NOT using input_audio_transcription parameter\")\n        print(\"[Agent] ⚠️ Reason: It causes LiveKit plugin to create a second agent participant (bug)\")\n        print(\"[Agent] ⚠️ Testing if transcription works automatically with AgentSession\")\n        \n        try:\n            # Use LiveKit's OpenAI plugin for RealtimeModel (speech-to-speech)\n            # But we'll use direct OpenAI Whisper API for transcription (not LiveKit plugin)\n            realtime_model = livekit_openai.realtime.RealtimeModel(\n                model=\"gpt-4o-realtime-preview\",\n                voice=\"shimmer\",\n                temperature=0.7\n            )\n            transcription_configured = False\n            print(\"[Agent] ✓ OpenAI RealtimeModel created WITHOUT input_audio_transcription\")\n            print(\"[Agent]   Using direct OpenAI Whisper API for transcription (not LiveKit plugin)\")\n        except Exception as e2:\n            print(f\"[Agent] ✗ ERROR creating RealtimeModel: {e2}\")\n            raise\n        \n        if not realtime_model:\n            raise Exception(\"Failed to create RealtimeModel\")\n        \n        print(\"[Agent] ✓ OpenAI RealtimeModel created successfully\")\n        \n        if not realtime_model:\n            raise Exception(\"Failed to create RealtimeModel with any configuration\")\n        \n        print(f\"[Agent]   Main Model: gpt-4o-realtime-preview (for conversation)\")\n        print(f\"[Agent]   Voice: shimmer\")\n        print(f\"[Agent]   Temperature: 0.7\")\n        print(f\"[Agent]   Transcription: ✅ Using direct OpenAI Whisper API (not LiveKit plugin)\")\n        print(f\"[Agent]   ⚠️ This avoids the double agent participant bug\")\n        print(f\"[Agent]   Agent instructions: {len(agent.instructions)} chars\")\n    except TypeError as e:\n        # If parameters are not supported, try with minimal config\n        print(f\"[Agent] WARNING: Some parameters not supported, trying minimal config: {e}\")\n        try:\n            # Create with minimal config - transcription is enabled by default in AgentSession\n            realtime_model = livekit_openai.realtime.RealtimeModel(\n                model=\"gpt-4o-realtime-preview\"\n            )\n            print(\"[Agent] ✓ OpenAI RealtimeModel created with minimal config\")\n            print(\"[Agent] 📝 Transcription is enabled by default in AgentSession (per LiveKit docs)\")\n        except Exception as e2:\n            print(f\"[Agent] ✗ ERROR creating RealtimeModel: {e2}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            return\n    except Exception as e:\n        print(f\"[Agent] ✗ ERROR creating RealtimeModel: {e}\")\n        print(\"[Agent] Check your OPENAI_API_KEY and ensure it's valid\")\n        print(\"[Agent] Verify you have access to gpt-4o-realtime-preview model\")\n        import traceback\n        print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n        return\n\n    # Configure VAD (Voice Activity Detection)\n    # Note: OpenAI Realtime API uses semantic VAD internally, but we use Silero VAD\n    # for initial detection before audio reaches OpenAI. This provides faster response.\n    # Reference: https://platform.openai.com/docs/guides/realtime#turn-detection\n    vad = silero.VAD.load(\n        min_speech_duration=0.15,  # Minimum 150ms of speech to trigger (more sensitive)\n        min_silence_duration=0.3,  # Wait 300ms of silence before considering speech ended (faster response)\n        activation_threshold=0.4,  # Lower threshold = more sensitive to speech (more sensitive)\n    )\n    print(\"[Agent] ✓ VAD configured with sensitive settings for better speech detection\")\n    print(\"[Agent]   Using Silero VAD for initial detection (OpenAI handles semantic VAD)\")\n    \n    session = AgentSession(\n        llm=realtime_model,\n        vad=vad,\n    )\n    \n    print(\"[Agent] 📋 AgentSession created with:\")\n    print(f\"[Agent]   - LLM: OpenAI RealtimeModel (gpt-4o-realtime-preview)\")\n    print(f\"[Agent]   - VAD: Silero (min_speech=0.15s, min_silence=0.3s, threshold=0.4)\")\n    print(\"[Agent] 📋 Session event handlers will be registered next...\")\n\n    # Helper function to send transcript to nurse in real-time\n    async def send_transcript_to_nurse(speaker: str, text: str):\n        \"\"\"Send transcript message to nurse via data channel.\"\"\"\n        if not ctx.room.local_participant:\n            return\n        \n        try:\n            payload = json.dumps({\n                \"type\": \"transcript\",\n                \"speaker\": speaker,\n                \"text\": text,\n                \"timestamp\": time.time()\n            }).encode(\"utf-8\")\n            \n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=True,\n                topic=\"lk-chat\"\n            )\n            print(f\"[Agent] 📤 Sent transcript to nurse: {speaker}: {text[:50]}...\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error sending transcript: {e}\")\n\n    # OpenAI Whisper transcription function\n    async def transcribe_audio_with_whisper(audio_data: bytes, sample_rate: int = 16000) -> Optional[str]:\n        \"\"\"Transcribe audio using OpenAI Whisper API.\"\"\"\n        if not openai_client:\n            print(\"[Agent] ⚠️ OpenAI client not available for Whisper transcription\")\n            return None\n        \n        try:\n            # Create a WAV file in memory\n            wav_buffer = io.BytesIO()\n            with wave.open(wav_buffer, 'wb') as wav_file:\n                wav_file.setnchannels(1)  # Mono\n                wav_file.setsampwidth(2)  # 16-bit\n                wav_file.setframerate(sample_rate)\n                wav_file.writeframes(audio_data)\n            \n            wav_buffer.seek(0)\n            \n            # Transcribe using Whisper API\n            print(\"[Agent] 🎤 Sending audio to OpenAI Whisper API for transcription...\")\n            transcript = await openai_client.audio.transcriptions.create(\n                model=\"whisper-1\",\n                file=(\"audio.wav\", wav_buffer.read(), \"audio/wav\"),\n                language=\"en\"\n            )\n            \n            text = transcript.text.strip()\n            if text:\n                print(f\"[Agent] ✅ Whisper transcription: '{text}'\")\n                return text\n            else:\n                print(\"[Agent] ⚠️ Whisper returned empty transcription\")\n                return None\n                \n        except Exception as e:\n            print(f\"[Agent] ❌ Error transcribing with Whisper: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            return None\n\n    # Audio buffer for patient speech (real-time transcription)\n    patient_audio_buffer: list[bytes] = []\n    patient_speaking = False\n    last_speech_time = 0.0\n    last_transcription_time = 0.0\n    realtime_transcription_task: Optional[asyncio.Task] = None\n    final_transcription_task: Optional[asyncio.Task] = None\n    accumulated_text = \"\"  # Track accumulated transcription text\n\n    async def send_partial_transcript(text: str):\n        \"\"\"Send partial/streaming transcript to nurse.\"\"\"\n        if not ctx.room.local_participant:\n            return\n        \n        try:\n            payload = json.dumps({\n                \"type\": \"transcript_stream\",\n                \"speaker\": \"Patient\",\n                \"text\": text,\n                \"is_partial\": True,\n                \"timestamp\": time.time()\n            }).encode(\"utf-8\")\n            \n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=False,  # Use unreliable for faster streaming updates\n                topic=\"lk-chat\"\n            )\n            print(f\"[Agent] 📤 Sent partial transcript: {text[:50]}...\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error sending partial transcript: {e}\")\n\n    async def process_realtime_transcription():\n        \"\"\"Process audio chunks in real-time while patient is speaking.\"\"\"\n        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, last_transcription_time, accumulated_text\n        \n        transcription_interval = 1.0  # Transcribe every 1 second while speaking\n        \n        while patient_speaking:\n            # Wait for interval or until speech stops\n            await asyncio.sleep(0.5)  # Check every 0.5 seconds\n            \n            # Check if patient is still speaking\n            if not patient_speaking:\n                break\n            \n            # Check if enough time has passed since last transcription\n            time_since_last = time.time() - last_transcription_time\n            if time_since_last < transcription_interval:\n                continue\n            \n            if not patient_audio_buffer:\n                continue\n            \n            # Get audio since last transcription\n            current_buffer = b''.join(patient_audio_buffer)\n            if len(current_buffer) < 8000:  # Less than 0.5 seconds at 16kHz\n                continue\n            \n            # Transcribe current chunk\n            try:\n                text = await transcribe_audio_with_whisper(current_buffer, sample_rate=16000)\n                if text:\n                    print(f\"[Agent] 🎤 Real-time transcription chunk: '{text}'\")\n                    \n                    # Update accumulated text\n                    if accumulated_text:\n                        accumulated_text += \" \" + text\n                    else:\n                        accumulated_text = text\n                    \n                    # Send partial transcript to nurse\n                    await send_partial_transcript(accumulated_text)\n                    \n                    # Clear buffer for next chunk (keep some overlap for context)\n                    # Keep last 0.2 seconds for context\n                    overlap_bytes = int(16000 * 2 * 0.2)  # 0.2 seconds at 16kHz, 16-bit\n                    if len(current_buffer) > overlap_bytes:\n                        patient_audio_buffer = [current_buffer[-overlap_bytes:]]\n                    else:\n                        patient_audio_buffer = [current_buffer]\n                    \n                    last_transcription_time = time.time()\n            except Exception as e:\n                print(f\"[Agent] ⚠️ Error in real-time transcription: {e}\")\n        \n        # Final transcription when speech ends\n        if patient_audio_buffer:\n            final_buffer = b''.join(patient_audio_buffer)\n            if len(final_buffer) >= 1600:  # At least 0.1 seconds\n                try:\n                    final_text = await transcribe_audio_with_whisper(final_buffer, sample_rate=16000)\n                    if final_text:\n                        # Combine with accumulated text\n                        if accumulated_text and not accumulated_text.endswith(final_text):\n                            # Only add if it's new content\n                            if final_text not in accumulated_text:\n                                final_full_text = accumulated_text + \" \" + final_text\n                            else:\n                                final_full_text = accumulated_text\n                        else:\n                            final_full_text = final_text if not accumulated_text else accumulated_text\n                        \n                        print(\"[Agent] 🔊🔊🔊 PATIENT SPEECH COMMITTED (via Whisper) 🔊🔊🔊\")\n                        print(f\"[Agent] 🔊 Final transcribed text: '{final_full_text}'\")\n                        print(\"[Agent] ✅✅✅ TRANSCRIPTION IS WORKING! ✅✅✅\")\n                        \n                        # Unsubscribe from agent audio\n                        asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n                        \n                        # Send final transcript\n                        agent.transcript.append(f\"PATIENT: {final_full_text}\")\n                        asyncio.create_task(send_transcript_to_nurse(\"Patient\", final_full_text))\n                        \n                        if not agent.paused:\n                            asyncio.create_task(check_auto_reports())\n                        \n                        # Reset accumulated text\n                        accumulated_text = \"\"\n                except Exception as e:\n                    print(f\"[Agent] ⚠️ Error in final transcription: {e}\")\n        \n        patient_audio_buffer.clear()\n        accumulated_text = \"\"\n\n    # Track patient speech - USING WHISPER API INSTEAD OF LIVEEKIT PLUGIN\n    # We'll use user_speech_committed as fallback, but primary transcription is via Whisper\n    @session.on(\"user_speech_committed\")\n    def on_user_speech(text: str):\n        # NOTE: This may not fire if LiveKit transcription is disabled\n        # We're primarily using Whisper API for transcription\n        if text and len(text.strip()) > 0:\n            print(\"[Agent] 🔊 LiveKit transcription received (fallback): \" + text[:50])\n            # Still process it, but Whisper is primary\n            agent.transcript.append(f\"PATIENT: {text}\")\n            asyncio.create_task(send_transcript_to_nurse(\"Patient\", text))\n            if not agent.paused:\n                asyncio.create_task(check_auto_reports())\n        else:\n            print(\"[Agent] ⚠️ user_speech_committed fired but text is empty - using Whisper instead\")\n    \n    print(\"[Agent] ✅ Event handler 'user_speech_committed' registered\")\n    print(\"[Agent] ⚠️ IMPORTANT: If patient speaks but you don't see '🔊 PATIENT SPEECH COMMITTED',\")\n    print(\"[Agent]    it means transcription is not working even though audio is reaching the session\")\n    print(\"[Agent]    Check the following:\")\n    print(\"[Agent]    1. Are you seeing '🎵 AUDIO DATA RECEIVED FROM PATIENT'? (audio is reaching)\")\n    print(\"[Agent]    2. Are you seeing '🎤 PATIENT STARTED SPEAKING'? (VAD detected speech)\")\n    print(\"[Agent]    3. Are you seeing '🎤 PATIENT STOPPED SPEAKING'? (speech ended)\")\n    print(\"[Agent]    4. If 1-3 are YES but no '🔊 PATIENT SPEECH COMMITTED', transcription is disabled\")\n    print(\"[Agent]    The LiveKit OpenAI plugin should enable transcription automatically\")\n    \n    # Track when user starts speaking (for debugging)\n    @session.on(\"user_started_speaking\")\n    def on_user_started_speaking():\n        nonlocal patient_speaking, patient_audio_buffer, last_speech_time, last_transcription_time, accumulated_text, realtime_transcription_task\n        print(\"[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING 🎤🎤🎤\")\n        print(\"[Agent] 🎤 Starting real-time transcription...\")\n        patient_speaking = True\n        patient_audio_buffer.clear()  # Clear previous buffer\n        accumulated_text = \"\"  # Reset accumulated text\n        last_speech_time = time.time()\n        last_transcription_time = time.time()\n        \n        # Start real-time transcription task\n        if realtime_transcription_task is None or realtime_transcription_task.done():\n            realtime_transcription_task = asyncio.create_task(process_realtime_transcription())\n    \n    # Track when user stops speaking\n    @session.on(\"user_stopped_speaking\")\n    def on_user_stopped_speaking():\n        nonlocal patient_speaking, last_speech_time\n        print(\"[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING 🎤🎤🎤\")\n        print(\"[Agent] 🎤 Finalizing real-time transcription...\")\n        last_speech_time = time.time()\n        # Real-time transcription task will handle final transcription\n    \n    # Track when audio is received (even before speech is detected)\n    # THIS IS THE FIRST EVENT THAT SHOULD FIRE WHEN PATIENT SPEAKS\n    @session.on(\"user_audio_received\")\n    def on_user_audio_received():\n        print(\"[Agent] 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT 🎵🎵🎵\")\n        print(\"[Agent] 🎵 This confirms audio is reaching the session!\")\n        print(\"[Agent] 🎵 VAD is processing audio to detect speech...\")\n        print(\"[Agent] 🎵 Audio will be transcribed using OpenAI Whisper API...\")\n        \n        # DEBUG: Check if transcription is configured\n        try:\n            if hasattr(session, 'llm'):\n                llm = session.llm\n                print(f\"[Agent] 🔍 DEBUG: Session LLM type: {type(llm)}\")\n                print(f\"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}\")\n                \n                # Check for transcription config\n                if hasattr(llm, 'input_audio_transcription'):\n                    print(f\"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}\")\n                elif hasattr(llm, 'inputAudioTranscription'):\n                    print(f\"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}\")\n                elif hasattr(llm, '_config'):\n                    config = getattr(llm, '_config', {})\n                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')\n                    if trans_config:\n                        print(f\"[Agent] ✅ Found transcription in _config: {trans_config}\")\n                    else:\n                        print(\"[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!\")\n                        print(f\"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}\")\n                else:\n                    print(\"[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!\")\n                    print(\"[Agent] ⚠️ This may mean transcription is not enabled!\")\n            else:\n                print(\"[Agent] ⚠️ Session has no LLM attribute!\")\n        except Exception as e:\n            print(f\"[Agent] ⚠️ Could not check transcription config: {e}\")\n        \n        if agent.paused:\n            print(\"[Agent] ⚠️ Agent is paused - ignoring audio\")\n        else:\n            print(\"[Agent] ✓ Agent is active - will process audio and detect speech\")\n            print(\"[Agent] ✓ Transcription should appear via user_speech_committed event\")\n            print(\"[Agent] ⚠️ If you don't see '🔊 PATIENT SPEECH COMMITTED' after this, transcription is not working\")\n    \n    print(\"[Agent] ✅ Event handler 'user_audio_received' registered\")\n    print(\"[Agent] ⚠️ If patient speaks but you don't see '🎵 AUDIO DATA RECEIVED',\")\n    print(\"[Agent]    it means RoomInputOptions isn't working or patient audio isn't reaching session\")\n\n    # Track AI speech\n    @session.on(\"agent_speech_committed\")\n    def on_agent_speech(text: str):\n        agent.transcript.append(f\"AI: {text}\")\n        \n        # Send AI transcript to nurse in real-time\n        asyncio.create_task(send_transcript_to_nurse(\"AI\", text))\n        \n        print(f\"[Agent] ✅✅✅ AI SPEECH COMMITTED: '{text}' ✅✅✅\")\n        print(f\"[Agent] 🔊 This response should be audible to the patient\")\n        print(\"[Agent] 🔍🔍🔍 POST-SPEECH-COMMITTED AUDIO TRACK AUDIT 🔍🔍🔍\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio after speaking to prevent echo\n        # This prevents echo during and after conversation\n        # Unsubscribe multiple times to catch any late subscriptions\n        for _ in range(3):\n            asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n        \n        if not agent.paused:\n            # After AI responds, we might now have enough Q&A to send nurse reports\n            asyncio.create_task(check_auto_reports())\n    \n    # Track streaming transcription from OpenAI Realtime API\n    # OpenAI Realtime API provides streaming transcription events\n    # We'll also listen for any streaming text events if available\n    try:\n        # Check if the session has streaming transcription events\n        # The OpenAI Realtime plugin may expose additional events for streaming\n        @session.on(\"user_speech_started\")\n        def on_user_speech_started():\n            \"\"\"Called when user starts speaking - prepare for streaming transcription.\"\"\"\n            print(\"[Agent] 🎤 User speech started - preparing for transcription...\")\n        \n        # If OpenAI Realtime API provides streaming transcript deltas, we can capture them here\n        # Note: The exact event names depend on the LiveKit OpenAI plugin implementation\n        # For now, we rely on user_speech_committed which gives us the full transcription\n        # but we send it immediately to the nurse for real-time display\n    except AttributeError:\n        # Some events may not be available in all plugin versions\n        print(\"[Agent] Note: Some streaming events may not be available in this plugin version\")\n    \n    # Track when AI starts speaking\n    @session.on(\"agent_started_speaking\")\n    def on_agent_started_speaking():\n        print(\"[Agent] 🗣️🗣️🗣️ AI STARTED SPEAKING 🗣️🗣️🗣️\")\n        print(\"[Agent] 🔍🔍🔍 PRE-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍\")\n        # CRITICAL: Immediately unsubscribe from own audio when agent starts speaking\n        # This prevents echo during conversation - unsubscribe multiple times to catch late subscriptions\n        for _ in range(3):\n            asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n        if agent.paused or agent.nurse_speaking:\n            print(f\"[Agent] ⚠️ AI silenced (paused={agent.paused}, nurse_speaking={agent.nurse_speaking})\")\n            session.interrupt()\n    \n    # Track when AI stops speaking\n    @session.on(\"agent_stopped_speaking\")\n    def on_agent_stopped_speaking():\n        print(\"[Agent] 🗣️🗣️🗣️ AI STOPPED SPEAKING 🗣️🗣️🗣️\")\n        print(\"[Agent] 🔍🔍🔍 POST-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍\")\n        # CRITICAL: Also unsubscribe after speaking stops to catch any late subscriptions\n        # Unsubscribe multiple times to be extra aggressive\n        for _ in range(3):\n            asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n    \n    # Track any errors in the session\n    @session.on(\"error\")\n    def on_session_error(error: Exception):\n        error_str = str(error)\n        print(f\"[Agent] ✗ Session error: {error}\")\n        \n        # Check if it's a recoverable OpenAI API error\n        if \"realtime_model_error\" in error_str.lower() or \"openai\" in error_str.lower():\n            if \"recoverable\" in error_str.lower() and \"true\" in error_str.lower():\n                print(\"[Agent] ⚠️ OpenAI Realtime API error is recoverable - session should retry automatically\")\n                print(\"[Agent] Common causes:\")\n                print(\"[Agent]   1. Temporary OpenAI API server issues\")\n                print(\"[Agent]   2. Rate limiting\")\n                print(\"[Agent]   3. Network connectivity issues\")\n                print(\"[Agent] The session should automatically retry...\")\n            elif \"server_error\" in error_str.lower():\n                print(\"[Agent] ⚠️ OpenAI Realtime API server error\")\n                print(\"[Agent] This is usually temporary - the session will retry\")\n                print(\"[Agent] If this persists, check:\")\n                print(\"[Agent]   1. OpenAI API status: https://status.openai.com\")\n                print(\"[Agent]   2. Your API key is valid and has quota\")\n                print(\"[Agent]   3. Network connectivity\")\n            else:\n                print(\"[Agent] ⚠️ OpenAI Realtime API error - check your API key and quota\")\n                print(\"[Agent] Verify OPENAI_API_KEY is set correctly in .env.local\")\n        \n        import traceback\n        try:\n            tb = traceback.format_exc()\n            if tb and tb != \"NoneType: None\":\n                print(f\"[Agent] Traceback: {tb}\")\n        except:\n            pass\n\n    # Track if nurse has connected\n    nurse_connected = asyncio.Event()\n    \n    # Periodic check task (declared early for cleanup access)\n    periodic_check_task = None\n    double_agent_check_task = None\n    \n    # Track when the problematic second agent is created\n    second_agent_created_time = None\n    \n    # Monitor connection state for persistence\n    @ctx.room.on(\"connection_state_changed\")\n    def on_connection_state_changed(state):\n        print(f\"[Agent] 🔌 Connection state changed: {state}\")\n        # Fix: Use correct enum value - check what values are available\n        try:\n            if hasattr(rtc.ConnectionState, 'DISCONNECTED'):\n                if state == rtc.ConnectionState.DISCONNECTED:\n                    print(\"[Agent] ⚠️ Connection lost - agent will attempt to maintain session\")\n            elif str(state) == \"DISCONNECTED\" or state.value == 0:  # Fallback check\n                print(\"[Agent] ⚠️ Connection lost - agent will attempt to maintain session\")\n        except Exception as e:\n            print(f\"[Agent] Note: Could not check connection state: {e}\")\n        \n        try:\n            if hasattr(rtc.ConnectionState, 'CONNECTED'):\n                if state == rtc.ConnectionState.CONNECTED:\n                    print(\"[Agent] ✅ Connection established/restored\")\n            elif str(state) == \"CONNECTED\" or (hasattr(state, 'value') and state.value == 1):\n                print(\"[Agent] ✅ Connection established/restored\")\n        except Exception:\n            pass\n    \n    # CRITICAL: Check for double agents when new participants connect\n    @ctx.room.on(\"participant_connected\")\n    def on_participant_connected_check_agent(participant):\n        \"\"\"Check if a newly connected participant is another agent.\"\"\"\n        nonlocal second_agent_created_time\n        \n        if not participant or not participant.identity:\n            return\n        \n        local_participant = getattr(ctx.room, \"local_participant\", None)\n        my_identity = local_participant.identity if local_participant else None\n        \n        # Skip if it's our own identity\n        if my_identity and participant.identity == my_identity:\n            return\n        \n        # Check if it's an agent (but not a transcription-only service)\n        identity_lower = participant.identity.lower()\n        if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n            # Check if it has audio tracks - if it has 0 tracks, it might be a transcription service\n            audio_tracks = {\n                k: v for k, v in participant.track_publications.items() \n                if v.kind == rtc.TrackKind.KIND_AUDIO\n            }\n            if len(audio_tracks) > 0:\n                # This is a speaking agent with audio tracks - EXIT!\n                print(f\"[Agent] ❌❌❌ DOUBLE AGENT DETECTED! ❌❌❌\")\n                print(f\"[Agent] Another speaking agent joined: {participant.identity}\")\n                print(f\"[Agent] Agent has {len(audio_tracks)} audio track(s) - this will cause double voice!\")\n                print(f\"[Agent] My identity: {my_identity}\")\n                print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n                # Gracefully exit by raising SystemExit (allows cleanup)\n                raise SystemExit(\"Double agent detected - exiting to prevent double voice\")\n            else:\n                # Agent with 0 audio tracks - this is the problematic second agent\n                second_agent_created_time = time.time()\n                print(f\"[Agent] ⚠️⚠️⚠️ PROBLEM: Agent participant with 0 audio tracks detected! ⚠️⚠️⚠️\")\n                print(f\"[Agent] ⚠️ Identity: {participant.identity}\")\n                print(f\"[Agent] ⚠️ My identity: {my_identity}\")\n                print(f\"[Agent] ⚠️ This should NOT exist - input_audio_transcription should NOT create a separate agent\")\n                print(f\"[Agent] ⚠️ This is likely a bug in LiveKit's OpenAI plugin\")\n                print(f\"[Agent] ⚠️ All tracks: {list(participant.track_publications.keys())}\")\n                print(f\"[Agent] ⚠️ Metadata: {getattr(participant, 'metadata', 'N/A')}\")\n                print(f\"[Agent] ⚠️ Timestamp: {second_agent_created_time}\")\n                print(f\"[Agent] ⚠️ Monitoring... will exit if transcription doesn't work after 1 minute\")\n    \n    # Periodic double agent check (runs every 5 seconds)\n    async def periodic_double_agent_check():\n        \"\"\"Periodically check for double agents.\"\"\"\n        check_count = 0\n        while True:\n            try:\n                await asyncio.sleep(5)  # Check every 5 seconds\n                check_count += 1\n                \n                local_participant = getattr(ctx.room, \"local_participant\", None)\n                my_identity = local_participant.identity if local_participant else None\n                \n                if not my_identity:\n                    continue\n                \n                # Count all agent participants\n                other_agents = []\n                for participant in ctx.room.remote_participants.values():\n                    if not participant or not participant.identity:\n                        continue\n                    \n                    # Skip if it's our own identity\n                    if participant.identity == my_identity:\n                        continue\n                    \n                    # Check if it's an agent\n                    identity_lower = participant.identity.lower()\n                    if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n                        audio_tracks = {\n                            k: v for k, v in participant.track_publications.items() \n                            if v.kind == rtc.TrackKind.KIND_AUDIO\n                        }\n                        other_agents.append((participant.identity, len(audio_tracks)))\n                \n                # If we find ANY other agent, it's a problem\n                # Even agents with 0 tracks shouldn't exist - they might be transcription services\n                # that are incorrectly being created as separate participants\n                if len(other_agents) > 0:\n                    if check_count % 6 == 0:  # Log every 30 seconds (6 * 5s)\n                        print(f\"[Agent] ⚠️ PERIODIC CHECK #{check_count}: Found {len(other_agents)} other agent(s): {other_agents}\")\n                    \n                    # If any agent has audio tracks, EXIT immediately\n                    for agent_identity, audio_count in other_agents:\n                        if audio_count > 0:\n                            print(f\"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT DETECTED! ❌❌❌\")\n                            print(f\"[Agent] Found speaking agent: {agent_identity} with {audio_count} audio track(s)\")\n                            print(f\"[Agent] My identity: {my_identity}\")\n                            print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n                            import sys\n                            sys.exit(0)\n                    \n                    # If we have agents with 0 tracks AND transcription isn't working, exit\n                    # This suggests the transcription service is being created incorrectly\n                    # Check if 1 minute has passed since second agent was created or since startup\n                    if len(other_agents) > 0:\n                        # Calculate time - use check_count as fallback if timestamp not available\n                        time_elapsed = check_count * 5  # 5 seconds per check\n                        if second_agent_created_time:\n                            time_elapsed = time.time() - second_agent_created_time\n                        \n                        if time_elapsed > 60:  # After 1 minute\n                            if len(agent.transcript) == 0:\n                                print(f\"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT + NO TRANSCRIPTION! ❌❌❌\")\n                                print(f\"[Agent] Found {len(other_agents)} agent(s) with 0 audio tracks: {other_agents}\")\n                                print(f\"[Agent] Transcription is NOT working (0 messages in transcript after {time_elapsed:.1f}s)\")\n                                print(f\"[Agent] This suggests transcription service is incorrectly created as separate agent\")\n                                print(f\"[Agent] My identity: {my_identity}\")\n                                print(\"[Agent] Exiting to prevent issues.\")\n                                # Gracefully exit by cancelling the main task\n                                # This allows cleanup to run properly\n                                raise SystemExit(\"Double agent detected - transcription not working\")\n            except asyncio.CancelledError:\n                print(\"[Agent] Periodic double agent check cancelled\")\n                break\n            except Exception as e:\n                print(f\"[Agent] Error in periodic double agent check: {e}\")\n                import traceback\n                print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n    \n    # Start periodic double agent check\n    double_agent_check_task = asyncio.create_task(periodic_double_agent_check())\n    print(\"[Agent] ✓ Started periodic double agent check (every 5 seconds)\")\n    \n    # Also check immediately for any existing agents\n    print(\"[Agent] 🔍 Checking for existing agents on startup...\")\n    local_participant = getattr(ctx.room, \"local_participant\", None)\n    my_identity = local_participant.identity if local_participant else None\n    other_agents_found = []\n    if my_identity:\n        for participant in ctx.room.remote_participants.values():\n            if not participant or not participant.identity:\n                continue\n            if participant.identity == my_identity:\n                continue\n            identity_lower = participant.identity.lower()\n            if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n                audio_tracks = {\n                    k: v for k, v in participant.track_publications.items() \n                    if v.kind == rtc.TrackKind.KIND_AUDIO\n                }\n                other_agents_found.append((participant.identity, len(audio_tracks)))\n                if len(audio_tracks) > 0:\n                    print(f\"[Agent] ❌❌❌ STARTUP CHECK: DOUBLE AGENT FOUND! ❌❌❌\")\n                    print(f\"[Agent] Found speaking agent: {participant.identity} with {len(audio_tracks)} audio track(s)\")\n                    print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n                    import sys\n                    sys.exit(0)\n        \n        if len(other_agents_found) > 0:\n            print(f\"[Agent] ⚠️⚠️⚠️ STARTUP WARNING: Found {len(other_agents_found)} agent(s) with 0 audio tracks: {other_agents_found}\")\n            print(f\"[Agent] ⚠️ These might be transcription services incorrectly created as separate participants\")\n            print(f\"[Agent] ⚠️ If transcription doesn't work, this is likely the cause\")\n            print(f\"[Agent] ⚠️ Monitoring... will exit if transcription doesn't start working after 1 minute\")\n    \n    # Disconnect agent when nurse leaves (but wait to allow reconnection)\n    @ctx.room.on(\"participant_disconnected\")\n    def on_participant_disconnected(participant):\n        if participant.identity and participant.identity.startswith(\"nurse\"):\n            print(f\"[Agent] Nurse disconnected: {participant.identity}\")\n            print(\"[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...\")\n            # Wait before disconnecting to allow for reconnection\n            asyncio.create_task(handle_nurse_disconnect_with_delay())\n    \n    async def handle_nurse_disconnect_with_delay():\n        \"\"\"Wait before disconnecting to allow for reconnection.\"\"\"\n        print(\"[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...\")\n        await asyncio.sleep(30)\n        \n        # Check if nurse reconnected\n        nurse_still_gone = True\n        for participant in ctx.room.remote_participants.values():\n            if participant.identity and participant.identity.startswith(\"nurse\"):\n                print(f\"[Agent] ✅ Nurse reconnected: {participant.identity}\")\n                nurse_still_gone = False\n                return\n        \n        if nurse_still_gone:\n            print(\"[Agent] 🔴🔴🔴 NURSE DID NOT RECONNECT - DISCONNECTING 🔴🔴🔴\")\n            await handle_nurse_disconnect()\n    \n    async def handle_nurse_disconnect():\n        \"\"\"Handle nurse disconnection - generate final reports and disconnect.\"\"\"\n        print(\"[Agent] 🔴🔴🔴 NURSE DISCONNECTED 🔴🔴🔴\")\n        print(f\"[Agent] 📊 Current transcript length: {len(agent.transcript)}\")\n        try:\n            # Generate final summary and diagnosis if there's transcript\n            if len(agent.transcript) > 0:\n                print(\"[Agent] 🔄 Generating final summary and diagnosis before disconnect...\")\n                if len(agent.transcript) > 0:\n                    print(f\"[Agent] 📊 Transcript content:\")\n                    for i, line in enumerate(agent.transcript[-10:], 1):  # Show last 10 lines\n                        print(f\"[Agent]   {i}. {line}\")\n                \n                summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)\n                diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)\n                \n                summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)\n                \n                print(f\"[Agent] 📊 Summary generated: {summary is not None}\")\n                print(f\"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}\")\n                \n                if not ctx.room.local_participant:\n                    print(\"[Agent] ⚠️ No local participant - cannot publish\")\n                    return\n                \n                if summary:\n                    payload = json.dumps({\"type\": \"ai_summary\", \"summary\": summary}).encode(\"utf-8\")\n                    print(f\"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes) to topic 'lk-chat'...\")\n                    try:\n                        await ctx.room.local_participant.publish_data(\n                            payload,\n                            topic=\"lk-chat\",\n                            reliable=True\n                        )\n                        print(\"[Agent] ✅✅✅ SUCCESS: Published final ai_summary (topic: lk-chat) ✅✅✅\")\n                    except Exception as e:\n                        print(f\"[Agent] ❌ ERROR publishing summary: {e}\")\n                else:\n                    print(\"[Agent] ⚠️ Summary generation returned None\")\n                \n                if final_diagnosis:\n                    payload = json.dumps({\n                        \"type\": \"differential_diagnosis\",\n                        \"diagnosis\": final_diagnosis,\n                        \"is_final\": True\n                    }).encode(\"utf-8\")\n                    print(f\"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes) to topic 'lk-chat'...\")\n                    try:\n                        await ctx.room.local_participant.publish_data(\n                            payload,\n                            topic=\"lk-chat\",\n                            reliable=True\n                        )\n                        print(\"[Agent] ✅✅✅ SUCCESS: Published final differential_diagnosis (topic: lk-chat) ✅✅✅\")\n                    except Exception as e:\n                        print(f\"[Agent] ❌ ERROR publishing diagnosis: {e}\")\n                else:\n                    print(\"[Agent] ⚠️ Diagnosis generation returned None\")\n            else:\n                print(\"[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate reports\")\n                print(\"[Agent] ⚠️ No conversation was captured during the call\")\n            \n            # Small delay to ensure messages are sent\n            await asyncio.sleep(1)\n            \n        except Exception as e:\n            print(f\"[Agent] Error during nurse disconnect handling: {e}\")\n        finally:\n            # Cancel periodic check task\n            if periodic_check_task and not periodic_check_task.done():\n                periodic_check_task.cancel()\n                try:\n                    await periodic_check_task\n                except asyncio.CancelledError:\n                    pass\n            # Cancel double agent check task\n            if double_agent_check_task and not double_agent_check_task.done():\n                double_agent_check_task.cancel()\n                try:\n                    await double_agent_check_task\n                except asyncio.CancelledError:\n                    pass\n            # Disconnect the agent from the room\n            print(\"[Agent] Disconnecting from room...\")\n            await ctx.room.disconnect()\n    \n    # Also track when nurse connects\n    @ctx.room.on(\"participant_connected\")\n    def on_nurse_connected(participant):\n        if participant.identity and participant.identity.startswith(\"nurse\"):\n            print(f\"[Agent] Nurse connected: {participant.identity}\")\n            nurse_connected.set()\n\n    # Wait for patient participant to join\n    print(f\"[Agent] Checking for existing participants...\")\n    print(f\"[Agent] Remote participants: {[(p.identity, p.sid) for p in ctx.room.remote_participants.values()]}\")\n    \n    patient_participant = None\n    \n    for p in ctx.room.remote_participants.values():\n        print(f\"[Agent] Checking participant: {p.identity} (starts with 'patient'? {p.identity and p.identity.startswith('patient')})\")\n        if p.identity and p.identity.startswith(\"patient\"):\n            patient_participant = p\n            print(f\"[Agent] ✓ Found patient already in room: {p.identity}\")\n            break\n    \n    if not patient_participant:\n        print(\"[Agent] ⏳ No patient found - waiting for patient to join...\")\n        print(\"[Agent] Patient window should open automatically. If not, check browser console.\")\n        patient_joined = asyncio.Event()\n        \n        def on_participant_connected(participant):\n            nonlocal patient_participant\n            print(f\"[Agent] Participant connected event: {participant.identity}\")\n            if participant.identity and participant.identity.startswith(\"patient\"):\n                patient_participant = participant\n                print(f\"[Agent] ✓ Patient joined: {participant.identity}\")\n                patient_joined.set()\n            else:\n                print(f\"[Agent] Participant '{participant.identity}' is not a patient (doesn't start with 'patient')\")\n        \n        ctx.room.on(\"participant_connected\", on_participant_connected)\n        \n        try:\n            print(\"[Agent] Waiting up to 300 seconds for patient to join...\")\n            await asyncio.wait_for(patient_joined.wait(), timeout=300)\n            print(\"[Agent] ✓ Patient joined successfully!\")\n        except asyncio.CancelledError:\n            # LiveKit will cancel the job when the room/call ends. Exit cleanly to avoid\n            # \"Task was destroyed but it is pending\" warnings.\n            print(\"[Agent] Job cancelled while waiting for patient (call likely ended). Exiting.\")\n            return\n        except asyncio.TimeoutError:\n            print(\"[Agent] ✗ TIMEOUT: Patient did not join within 300 seconds\")\n            print(\"[Agent] Troubleshooting:\")\n            print(\"[Agent]   1. Check if patient window opened automatically\")\n            print(\"[Agent]   2. Check browser console for connection errors\")\n            print(\"[Agent]   3. Verify patient token was generated correctly\")\n            return\n        finally:\n            # Best-effort cleanup of the handler\n            try:\n                ctx.room.off(\"participant_connected\", on_participant_connected)\n            except Exception:\n                pass\n    else:\n        print(f\"[Agent] ✓ Patient already in room: {patient_participant.identity}\")\n\n    # Explicitly subscribe ONLY to patient and nurse audio tracks (NOT agents)\n    async def ensure_patient_audio_subscription():\n        \"\"\"Ensure we're subscribed to patient and nurse audio tracks, but NOT agent tracks.\"\"\"\n        if not patient_participant:\n            return\n        \n        try:\n            # Wait a bit for tracks to be published\n            await asyncio.sleep(1)\n            \n            # Get all track publications\n            all_tracks = patient_participant.track_publications\n            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}\n            \n            print(f\"[Agent] Checking patient audio tracks: {len(audio_tracks)} found\")\n            \n            # Manually subscribe to patient audio tracks (since we're using NO_AUTO_SUBSCRIBE)\n            for track_sid, track_pub in audio_tracks.items():\n                if not track_pub.subscribed:\n                    try:\n                        if hasattr(track_pub, 'set_subscribed'):\n                            result = track_pub.set_subscribed(True)\n                            if result is not None:\n                                try:\n                                    await result\n                                except TypeError:\n                                    pass\n                            print(f\"[Agent] ✓ Manually subscribed to patient audio track {track_sid}\")\n                    except Exception as e:\n                        print(f\"[Agent] ⚠️ Could not subscribe to patient track {track_sid}: {e}\")\n                else:\n                    print(f\"[Agent] ✓ Track {track_sid} is already subscribed\")\n                \n                # Check if track is muted\n                if track_pub.muted:\n                    print(f\"[Agent] ⚠️ WARNING: Patient audio track {track_sid} is MUTED!\")\n                else:\n                    print(f\"[Agent] ✓ Patient audio track {track_sid} is NOT muted\")\n            \n            # Also subscribe to nurse audio tracks (but NOT agents)\n            for remote_participant in ctx.room.remote_participants.values():\n                if not remote_participant or not remote_participant.identity:\n                    continue\n                \n                # Only subscribe to nurse audio, NOT agents\n                if remote_participant.identity.startswith(\"nurse-\"):\n                    nurse_audio_tracks = {\n                        k: v for k, v in remote_participant.track_publications.items() \n                        if v.kind == rtc.TrackKind.KIND_AUDIO\n                    }\n                    for track_sid, track_pub in nurse_audio_tracks.items():\n                        if not track_pub.subscribed:\n                            try:\n                                if hasattr(track_pub, 'set_subscribed'):\n                                    result = track_pub.set_subscribed(True)\n                                    if result is not None:\n                                        try:\n                                            await result\n                                        except TypeError:\n                                            pass\n                                    print(f\"[Agent] ✓ Manually subscribed to nurse audio track {track_sid}\")\n                            except Exception as e:\n                                print(f\"[Agent] ⚠️ Could not subscribe to nurse track {track_sid}: {e}\")\n        except Exception as e:\n            print(f\"[Agent] Error checking/subscribing to audio tracks: {e}\")\n    \n    # Set up listener for when patient publishes tracks\n    async def handle_track_published_async(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):\n        \"\"\"Handle when patient publishes a new track (async handler).\"\"\"\n        if participant.identity != patient_participant.identity:\n            return\n        \n        if publication.kind == rtc.TrackKind.KIND_AUDIO:\n            print(f\"[Agent] 🔊 Patient published audio track: {publication.sid}\")\n            # Note: Tracks are automatically subscribed when using RoomInputOptions\n            # No need to manually subscribe - LiveKit handles this\n            \n            # Check if muted\n            if publication.muted:\n                print(f\"[Agent] ⚠️ WARNING: New patient audio track is MUTED!\")\n            else:\n                print(f\"[Agent] ✓ New patient audio track is NOT muted\")\n                print(f\"[Agent] ✓ Track will be automatically subscribed by RoomInputOptions\")\n    \n    # Register track published handler (sync wrapper for async handler)\n    def on_track_published(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):\n        \"\"\"Synchronous wrapper for track_published event.\"\"\"\n        # Log ALL track publications for debugging\n        participant_identity = participant.identity if participant else 'None'\n        is_agent = \"agent\" in participant_identity.lower() if participant_identity else False\n        print(f\"[Agent] 🔍🔍🔍 TRACK PUBLISHED EVENT 🔍🔍🔍\")\n        print(f\"[Agent] 🔍 Track SID: {publication.sid}\")\n        print(f\"[Agent] 🔍 Participant: {participant_identity}\")\n        print(f\"[Agent] 🔍 Track kind: {publication.kind}\")\n        print(f\"[Agent] 🔍 Is agent track: {is_agent}\")\n        if is_agent:\n            print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Agent track published - will check for subscriptions!\")\n        asyncio.create_task(handle_track_published_async(publication, participant))\n    \n    ctx.room.on(\"track_published\", on_track_published)\n    print(\"[Agent] ✓ Registered track_published handler for patient audio\")\n    \n    # CRITICAL: Prevent agent from subscribing to its own audio tracks (prevents echo/feedback)\n    async def unsubscribe_from_agent_audio_tracks():\n        \"\"\"Aggressively unsubscribe from ALL agent audio tracks (own and other agents) to prevent echo.\"\"\"\n        if not local_participant:\n            return\n        \n        try:\n            unsubscribed_count = 0\n            total_agent_tracks = 0\n            subscribed_agent_tracks = 0\n            \n            print(f\"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\")\n            print(f\"[Agent] 🔍 Local participant identity: {local_participant.identity}\")\n            print(f\"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}\")\n            \n            # CRITICAL: Unsubscribe from ALL agents' audio tracks (including other agents in the room)\n            # This prevents echo when multiple agents are in the same room\n            for remote_participant in ctx.room.remote_participants.values():\n                if not remote_participant or not remote_participant.identity:\n                    continue\n                \n                # Check if this is ANY agent (own or other agents)\n                remote_identity = remote_participant.identity\n                is_agent = (\n                    remote_identity == local_participant.identity or  # Own audio\n                    remote_identity.lower().startswith(\"agent-\") or   # Other agents\n                    \"agent\" in remote_identity.lower()                # Any agent-like identity\n                )\n                \n                if is_agent:\n                    # Unsubscribe from ALL agent audio tracks\n                    remote_audio_tracks = {\n                        k: v for k, v in remote_participant.track_publications.items() \n                        if v.kind == rtc.TrackKind.KIND_AUDIO\n                    }\n                    total_agent_tracks += len(remote_audio_tracks)\n                    \n                    print(f\"[Agent] 🔍 Found AGENT participant: {remote_identity}\")\n                    print(f\"[Agent] 🔍   - Has {len(remote_audio_tracks)} audio track(s)\")\n                    \n                    for track_sid, track_pub in remote_audio_tracks.items():\n                        # Only RemoteTrackPublication has 'subscribed' attribute\n                        is_subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed\n                        if is_subscribed:\n                            subscribed_agent_tracks += 1\n                            print(f\"[Agent] 🔍   - Track {track_sid}: SUBSCRIBED (THIS CAUSES ECHO!)\")\n                        else:\n                            print(f\"[Agent] 🔍   - Track {track_sid}: NOT subscribed (good)\")\n                        \n                        if is_subscribed:\n                            try:\n                                # Check if set_subscribed exists and is callable\n                                if hasattr(track_pub, 'set_subscribed'):\n                                    result = track_pub.set_subscribed(False)\n                                    # If it returns a coroutine, await it; otherwise it's synchronous\n                                    if result is not None:\n                                        try:\n                                            await result\n                                        except TypeError:\n                                            # Not awaitable, that's fine - it's synchronous\n                                            pass\n                                    unsubscribed_count += 1\n                                    if remote_identity == local_participant.identity:\n                                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OWN audio track {track_sid} (prevents echo!)\")\n                                    else:\n                                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OTHER AGENT audio track {track_sid} from {remote_identity} (prevents echo!)\")\n                            except Exception as e:\n                                print(f\"[Agent] ❌ Error unsubscribing from {track_sid}: {e}\")\n                else:\n                    # Log non-agent participants for debugging\n                    remote_audio_tracks = {\n                        k: v for k, v in remote_participant.track_publications.items() \n                        if v.kind == rtc.TrackKind.KIND_AUDIO\n                    }\n                    if len(remote_audio_tracks) > 0:\n                        print(f\"[Agent] 🔍 Found NON-AGENT participant: {remote_identity} ({len(remote_audio_tracks)} audio tracks)\")\n            \n            print(f\"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\")\n            print(f\"[Agent] 🔍 Total agent audio tracks found: {total_agent_tracks}\")\n            print(f\"[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): {subscribed_agent_tracks}\")\n            print(f\"[Agent] 🔍 Unsubscribed tracks: {unsubscribed_count}\")\n            \n            if subscribed_agent_tracks > 0:\n                print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Found {subscribed_agent_tracks} subscribed agent audio track(s) - THIS IS CAUSING ECHO!\")\n            if unsubscribed_count > 0:\n                print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Unsubscribed from {unsubscribed_count} agent audio track(s) - echo was happening!\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error in echo prevention check: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n    \n    # Alias for backward compatibility\n    unsubscribe_from_own_audio_tracks = unsubscribe_from_agent_audio_tracks\n    \n    async def handle_local_track_published(publication: rtc.TrackPublication):\n        \"\"\"Handle when agent publishes its own audio track - immediately prevent echo.\"\"\"\n        if publication.kind == rtc.TrackKind.KIND_AUDIO and local_participant:\n            try:\n                # LocalTrackPublication doesn't have 'subscribed' attribute\n                # But we should check if this track appears as a remote track that's subscribed\n                print(f\"[Agent] 🔇🔇🔇 Local audio track published {publication.sid} - immediately preventing echo...\")\n                # Immediately unsubscribe from all agent audio (including this new track)\n                await unsubscribe_from_agent_audio_tracks()\n                # Also schedule another check in case subscription happens asynchronously\n                await asyncio.sleep(0.1)\n                await unsubscribe_from_agent_audio_tracks()\n            except Exception as e:\n                print(f\"[Agent] Note: Could not check own audio track: {e}\")\n    \n    def on_local_track_published(publication: rtc.TrackPublication):\n        \"\"\"Synchronous wrapper for local track published event.\"\"\"\n        asyncio.create_task(handle_local_track_published(publication))\n    \n    # Use room's local_track_published event instead of local_participant.on()\n    ctx.room.on(\"local_track_published\", on_local_track_published)\n    print(\"[Agent] ✓ Registered handler to prevent subscribing to own audio tracks\")\n    \n    # Also handle track_subscribed events to catch any auto-subscriptions\n    async def handle_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):\n        \"\"\"Unsubscribe from agent's own audio tracks if they get auto-subscribed.\"\"\"\n        if not local_participant or publication.kind != rtc.TrackKind.KIND_AUDIO:\n            return\n        \n        # Log ALL track subscriptions for debugging\n        participant_identity = None\n        try:\n            if participant and hasattr(participant, 'identity'):\n                participant_identity = participant.identity\n            elif hasattr(publication, 'participant') and publication.participant:\n                participant_identity = publication.participant.identity\n        except Exception:\n            pass\n        \n        print(f\"[Agent] 🔍🔍🔍 TRACK SUBSCRIBED EVENT 🔍🔍🔍\")\n        print(f\"[Agent] 🔍 Track SID: {publication.sid}\")\n        print(f\"[Agent] 🔍 Participant: {participant_identity}\")\n        print(f\"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}\")\n        print(f\"[Agent] 🔍 Track kind: {publication.kind}\")\n        print(f\"[Agent] 🔍 Is subscribed: {hasattr(publication, 'subscribed') and publication.subscribed if hasattr(publication, 'subscribed') else 'N/A'}\")\n        \n        # Check if this is ANY agent's track (own or other agents) - unsubscribe from ALL agents\n        is_agent_track = False\n        try:\n            if participant and hasattr(participant, 'identity'):\n                participant_identity = participant.identity\n                is_agent_track = (\n                    participant_identity == local_participant.identity or  # Own audio\n                    participant_identity.lower().startswith(\"agent-\") or   # Other agents\n                    \"agent\" in participant_identity.lower()                # Any agent-like identity\n                )\n            elif hasattr(publication, 'participant') and publication.participant:\n                participant_identity = publication.participant.identity\n                is_agent_track = (\n                    participant_identity == local_participant.identity or\n                    participant_identity.lower().startswith(\"agent-\") or\n                    \"agent\" in participant_identity.lower()\n                )\n        except Exception as e:\n            print(f\"[Agent] Note: Could not check participant identity: {e}\")\n        \n        if is_agent_track:\n            print(f\"[Agent] ⚠️⚠️⚠️ CRITICAL: AGENT TRACK SUBSCRIBED - THIS WILL CAUSE ECHO! ⚠️⚠️⚠️\")\n            print(f\"[Agent] ⚠️ Track: {publication.sid}, Participant: {participant_identity}\")\n            try:\n                # Always try to unsubscribe when track_subscribed event fires for agent tracks\n                # This event fires when subscription happens, so we must unsubscribe immediately\n                if hasattr(publication, 'set_subscribed'):\n                    result = publication.set_subscribed(False)\n                    # If it returns a coroutine, await it; otherwise it's synchronous\n                    if result is not None:\n                        try:\n                            await result\n                        except TypeError:\n                            # Not awaitable, that's fine - it's synchronous\n                            pass\n                    if participant_identity and participant_identity == local_participant.identity:\n                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OWN audio track {publication.sid} (prevents echo during conversation!)\")\n                    else:\n                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OTHER AGENT audio track {publication.sid} from {participant_identity} (prevents echo!)\")\n                # Also trigger a full check to catch any other subscriptions\n                asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n            except Exception as e:\n                print(f\"[Agent] ⚠️ Error unsubscribing from agent track: {e}\")\n                # Still trigger full check even if individual unsubscribe failed\n                asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n    \n    def on_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):\n        \"\"\"Synchronous wrapper for track_subscribed event.\"\"\"\n        asyncio.create_task(handle_track_subscribed(track, publication, participant))\n        \n        # Capture audio frames from patient for Whisper transcription\n        if (track.kind == rtc.TrackKind.KIND_AUDIO and \n            participant and \n            participant.identity and \n            \"patient\" in participant.identity.lower() and\n            not participant.identity.startswith(\"agent\")):\n            print(f\"[Agent] 🎤 Patient audio track subscribed - setting up Whisper audio capture\")\n            asyncio.create_task(capture_patient_audio_for_whisper(track))\n    \n    ctx.room.on(\"track_subscribed\", on_track_subscribed)\n    \n    # Audio capture function for Whisper - works independently of AgentSession\n    async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):\n        \"\"\"Capture audio frames from patient track and buffer for Whisper transcription.\"\"\"\n        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, accumulated_text, realtime_transcription_task\n        \n        try:\n            audio_stream = rtc.AudioStream(track)\n            print(\"[Agent] ✅ AudioStream created for patient track\")\n            \n            # Track audio levels to detect speech\n            audio_level_threshold = 0.01  # Minimum audio level to consider as speech\n            consecutive_speech_frames = 0\n            consecutive_silence_frames = 0\n            frames_for_speech = 5  # Need 5 frames of speech to trigger\n            frames_for_silence = 10  # Need 10 frames of silence to stop\n            \n            frame_count = 0\n            @audio_stream.on(\"frame_received\")\n            def on_audio_frame(frame: rtc.AudioFrame):\n                nonlocal patient_audio_buffer, patient_speaking, last_speech_time, frame_count\n                nonlocal consecutive_speech_frames, consecutive_silence_frames, accumulated_text, realtime_transcription_task\n                \n                frame_count += 1\n                if frame_count % 100 == 0:  # Log every 100 frames\n                    print(f\"[Agent] 🎵 Audio frames received: {frame_count} (patient_speaking={patient_speaking})\")\n                \n                try:\n                    # Calculate audio level to detect speech\n                    import numpy as np\n                    if hasattr(frame, 'data'):\n                        if isinstance(frame.data, np.ndarray):\n                            # Calculate RMS (root mean square) for audio level\n                            audio_level = np.sqrt(np.mean(frame.data.astype(np.float32) ** 2))\n                            \n                            # Detect speech based on audio level\n                            if audio_level > audio_level_threshold:\n                                consecutive_speech_frames += 1\n                                consecutive_silence_frames = 0\n                                \n                                # Start capturing if we detect speech\n                                if not patient_speaking and consecutive_speech_frames >= frames_for_speech:\n                                    patient_speaking = True\n                                    last_speech_time = time.time()\n                                    patient_audio_buffer.clear()\n                                    accumulated_text = \"\"  # Reset accumulated text\n                                    print(\"[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING (detected via audio level) 🎤🎤🎤\")\n                                    print(f\"[Agent] 🎤 Audio level: {audio_level:.4f} (threshold: {audio_level_threshold})\")\n                                    # Start real-time transcription task\n                                    if realtime_transcription_task is None or realtime_transcription_task.done():\n                                        realtime_transcription_task = asyncio.create_task(process_realtime_transcription())\n                            else:\n                                consecutive_speech_frames = 0\n                                consecutive_silence_frames += 1\n                                \n                                # Stop capturing if we detect silence\n                                if patient_speaking and consecutive_silence_frames >= frames_for_silence:\n                                    patient_speaking = False\n                                    last_speech_time = time.time()\n                                    print(\"[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING (detected via audio level) 🎤🎤🎤\")\n                                    print(f\"[Agent] 🎤 Final audio level: {audio_level:.4f}\")\n                            \n                            # Always capture audio if patient is speaking\n                            if patient_speaking:\n                                # Convert AudioFrame to bytes (PCM 16-bit)\n                                audio_data = frame.data.astype(np.int16).tobytes()\n                                patient_audio_buffer.append(audio_data)\n                                last_speech_time = time.time()\n                        else:\n                            # Fallback for non-numpy data\n                            if patient_speaking:\n                                audio_data = bytes(frame.data)\n                                patient_audio_buffer.append(audio_data)\n                                last_speech_time = time.time()\n                except Exception as e:\n                    print(f\"[Agent] ⚠️ Error processing audio frame: {e}\")\n                    import traceback\n                    print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            \n            print(\"[Agent] ✅ Audio frame capture set up for Whisper transcription (independent of AgentSession)\")\n            print(\"[Agent] ✅ Will detect speech via audio level analysis\")\n        except Exception as e:\n            print(f\"[Agent] ⚠️ Error setting up audio capture: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n    print(\"[Agent] ✓ Registered handler to prevent auto-subscribing to own audio tracks\")\n    \n    # Immediately unsubscribe from any existing own audio tracks\n    if local_participant:\n        print(\"[Agent] 🔇🔇🔇 Immediately checking and unsubscribing from own audio tracks...\")\n        await unsubscribe_from_own_audio_tracks()\n\n    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()\n        \n        # Configure room input - listen to patient's audio\n        # RoomInputOptions tells the session which participant's audio to process\n        # Verify RealtimeModel is configured correctly\n        # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n        print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n        print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n        print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n        print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n        print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")\n        \n        room_input_opts = RoomInputOptions(\n            participant_identity=participant_identity,\n        )\n        print(f\"[Agent] RoomInputOptions configured:\")\n        print(f\"[Agent]   - participant_identity: {participant_identity}\")\n        print(f\"[Agent]   - This tells the session to listen to: {participant_identity}\")\n        \n        # Verify patient participant exists and has audio\n        if patient_participant:\n            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                           if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent]   - Patient has {len(audio_tracks)} audio track(s)\")\n            for track_sid, track_pub in audio_tracks.items():\n                print(f\"[Agent]     Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n        \n        print(f\"[Agent] Starting AgentSession with RoomInputOptions...\")\n        print(f\"[Agent] ⚠️ CRITICAL: Verifying patient participant before session start...\")\n        if not patient_participant:\n            print(\"[Agent] ❌❌❌ ERROR: patient_participant is None!\")\n            print(\"[Agent] ❌ Cannot start session without patient participant\")\n            return\n        print(f\"[Agent] ✓ Patient participant exists: {patient_participant.identity}\")\n        \n        # Double-check audio tracks exist right before starting\n        audio_tracks_check = {k: v for k, v in patient_participant.track_publications.items() \n                             if v.kind == rtc.TrackKind.KIND_AUDIO}\n        print(f\"[Agent] ⚠️ Audio tracks check before session.start(): {len(audio_tracks_check)}\")\n        if len(audio_tracks_check) == 0:\n            print(\"[Agent] ⚠️⚠️⚠️ WARNING: No audio tracks found right before session.start()!\")\n            print(\"[Agent] ⚠️ Patient must enable microphone BEFORE session starts\")\n            print(\"[Agent] ⚠️ Session will start but won't receive audio until patient enables mic\")\n        else:\n            for track_sid, track_pub in audio_tracks_check.items():\n                print(f\"[Agent] ✓ Found track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n        \n        # NOTE: We're using OpenAI Whisper API directly for transcription, not LiveKit's plugin\n        # The LiveKit transcription stream handler is disabled to avoid double agent participant bug\n        # The entire transcription handler code has been removed\n        print(\"[Agent] ✅ Using OpenAI Whisper API for transcription (LiveKit plugin disabled)\")\n        \n        # Removed: async_handle_transcription_stream function\n        # Removed: handle_transcription_stream wrapper\n        # Removed: ctx.room.register_text_stream_handler registration\n        \n        # DEBUG: Verify transcription config before starting session\n        print(\"[Agent] 🔍🔍🔍 PRE-START TRANSCRIPTION VERIFICATION 🔍🔍🔍\")\n        try:\n            if hasattr(session, 'llm') and session.llm:\n                llm = session.llm\n                print(f\"[Agent] 🔍 Session LLM type: {type(llm).__name__}\")\n                print(f\"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}\")\n                \n                # Check for transcription config\n                if hasattr(llm, 'input_audio_transcription'):\n                    print(f\"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}\")\n                elif hasattr(llm, 'inputAudioTranscription'):\n                    print(f\"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}\")\n                elif hasattr(llm, '_config'):\n                    config = getattr(llm, '_config', {})\n                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')\n                    if trans_config:\n                        print(f\"[Agent] ✅ Found transcription in _config: {trans_config}\")\n                    else:\n                        print(\"[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!\")\n                        print(f\"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}\")\n                else:\n                    print(\"[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!\")\n                    print(\"[Agent] ⚠️ This may mean transcription is not enabled!\")\n            else:\n                print(\"[Agent] ⚠️ Session has no LLM attribute!\")\n        except Exception as e:\n            print(f\"[Agent] ⚠️ Could not verify transcription config: {e}\")\n        print(\"[Agent] 🔍🔍🔍 END PRE-START VERIFICATION 🔍🔍🔍\")\n        \n        await session.start(\n            room=ctx.room,\n            agent=agent,\n            room_input_options=room_input_opts,\n        )\n        print(f\"[Agent] ✓ Session.start() completed\")\n        print(\"[Agent] ✓ Session started successfully\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts\n        # Session.start() may cause auto-subscription to own audio, causing echo\n        print(\"[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...\")\n        print(\"[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍\")\n        await unsubscribe_from_agent_audio_tracks()\n        print(\"[Agent] ✓✓✓ Post-session-start anti-echo check completed\")\n        \n        # Verify session is actually listening\n        print(f\"[Agent] ⚠️ Post-start verification:\")\n        room_input_identity = getattr(room_input_opts, 'participant_identity', None)\n        patient_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent]   - RoomInputOptions participant_identity: {room_input_identity}\")\n        print(f\"[Agent]   - Patient participant identity: {patient_identity}\")\n        if room_input_identity == patient_identity:\n            print(f\"[Agent]   ✅ MATCH - RoomInputOptions correctly configured!\")\n        else:\n            print(f\"[Agent]   ❌❌❌ MISMATCH - This will prevent transcription!\")\n            print(f\"[Agent]   ❌ RoomInputOptions is listening to: {room_input_identity}\")\n            print(f\"[Agent]   ❌ But patient is: {patient_identity}\")\n        \n        # Check if session has access to room audio\n        print(f\"[Agent] ⚠️ Session audio input verification:\")\n        print(f\"[Agent]   - Session room: {session.room.name if hasattr(session, 'room') and session.room else 'Not set'}\")\n        print(f\"[Agent]   - Session agent: {session.agent.__class__.__name__ if hasattr(session, 'agent') and session.agent else 'Not set'}\")\n        print(f\"[Agent]   - Session room_input_options: {session.room_input_options if hasattr(session, 'room_input_options') else 'Not set'}\")\n        print(\"[Agent] \" + \"=\"*60)\n        print(\"[Agent] 📊 DIAGNOSTIC SUMMARY:\")\n        print(f\"[Agent]   ✓ Patient participant: {participant_identity}\")\n        print(f\"[Agent]   ✓ RoomInputOptions: listening to {participant_identity}\")\n        if patient_participant:\n            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                           if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent]   ✓ Patient audio tracks: {len(audio_tracks)}\")\n            for track_sid, track_pub in audio_tracks.items():\n                print(f\"[Agent]     - {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n        print(\"[Agent] \" + \"=\"*60)\n        print(\"[Agent] 🔊 PATIENT INSTRUCTIONS:\")\n        print(\"[Agent]   1. Make sure microphone is enabled (not muted)\")\n        print(\"[Agent]   2. Speak clearly into microphone\")\n        print(\"[Agent]   3. Wait for AI to respond\")\n        print(\"[Agent] 🔊 EXPECTED LOGS WHEN PATIENT SPEAKS:\")\n        print(\"[Agent]   → 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT\")\n        print(\"[Agent]   → 🎤🎤🎤 PATIENT STARTED SPEAKING\")\n        print(\"[Agent]   → 🎤🎤🎤 PATIENT STOPPED SPEAKING\")\n        print(\"[Agent]   → 🔊 Patient speech detected: '...'\")\n        print(\"[Agent] \" + \"=\"*60)\n        \n        # Check audio subscription again after session starts\n        await asyncio.sleep(2)\n        await ensure_patient_audio_subscription()\n        \n        # Log current state\n        print(f\"[Agent] 📊 Current transcript: {len(agent.transcript)} messages\")\n        if len(agent.transcript) == 0:\n            print(\"[Agent] ⚠️ Transcript is empty - waiting for patient to speak...\")\n            print(\"[Agent] ⚠️ Summary/diagnosis will only generate after conversation starts\")\n        \n        # CRITICAL: Start continuous echo prevention task\n        # This continuously monitors and unsubscribes from agent audio tracks to prevent echo\n        async def continuous_echo_prevention():\n            \"\"\"Continuously monitor and unsubscribe from agent audio tracks to prevent echo.\"\"\"\n            while True:\n                try:\n                    await asyncio.sleep(1)  # Check every 1 second\n                    # Continuously unsubscribe from agent audio tracks\n                    await unsubscribe_from_agent_audio_tracks()\n                except asyncio.CancelledError:\n                    print(\"[Agent] Continuous echo prevention task cancelled\")\n                    raise\n                except Exception as e:\n                    print(f\"[Agent] Error in continuous echo prevention: {e}\")\n        \n        # Start continuous echo prevention task\n        echo_prevention_task = asyncio.create_task(continuous_echo_prevention())\n        print(\"[Agent] ✓ Started continuous echo prevention task (checks every 1 second)\")\n        \n        # Start periodic audio diagnostics\n        async def periodic_audio_diagnostics():\n            \"\"\"Periodically check if audio is being received.\"\"\"\n            while True:\n                await asyncio.sleep(10)  # Check every 10 seconds\n                if not patient_participant:\n                    print(\"[Agent] ⚠️ [DIAGNOSTIC] Patient participant is None\")\n                    continue\n                \n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                print(f\"[Agent] ⚠️ [DIAGNOSTIC] Patient has {len(audio_tracks)} audio track(s)\")\n                for track_sid, track_pub in audio_tracks.items():\n                    print(f\"[Agent] ⚠️ [DIAGNOSTIC] Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n                \n                if len(agent.transcript) == 0:\n                    print(\"[Agent] ⚠️ [DIAGNOSTIC] No transcription yet - audio may not be reaching session\")\n                    print(\"[Agent] ⚠️ [DIAGNOSTIC] Expected events when patient speaks:\")\n                    print(\"[Agent]      1. 🎵 AUDIO DATA RECEIVED FROM PATIENT\")\n                    print(\"[Agent]      2. 🎤 PATIENT STARTED SPEAKING\")\n                    print(\"[Agent]      3. 🎤 PATIENT STOPPED SPEAKING\")\n                    print(\"[Agent]      4. 🔊 PATIENT SPEECH COMMITTED\")\n                else:\n                    print(f\"[Agent] ✓ [DIAGNOSTIC] Transcription working! {len(agent.transcript)} messages captured\")\n        \n        # Start diagnostics task\n        asyncio.create_task(periodic_audio_diagnostics())\n        print(\"[Agent] ✓ Started periodic audio diagnostics (every 10s)\")\n    except Exception as e:\n        print(f\"[Agent] ✗ ERROR starting session: {e}\")\n        import traceback\n        print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n        print(\"[Agent] Check your LiveKit and OpenAI configuration\")\n        print(\"[Agent] Common issues:\")\n        print(\"[Agent]   1. OPENAI_API_KEY not set or invalid\")\n        print(\"[Agent]   2. Patient not connected or microphone disabled\")\n        print(\"[Agent]   3. LiveKit connection issues\")\n        return\n\n    # Initial greeting - instructions are already set in agent creation\n    # The agent will greet naturally based on its instructions when patient speaks\n    try:\n        initial_greeting_instruction = build_initial_greeting(patient_data)\n        print(f\"[Agent] 📢 Initial greeting instruction prepared\")\n        print(\"[Agent] ✓ Agent instructions already include greeting guidance\")\n        print(\"[Agent] 🔊 Agent will greet patient when patient speaks\")\n        print(\"[Agent] The agent's instructions include: greet warmly, introduce yourself, ask how they're feeling\")\n    except Exception as e:\n        print(f\"[Agent] ✗ ERROR preparing initial greeting: {e}\")\n        import traceback\n        print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n        # Continue anyway - agent should still respond to speech\n\n    print(\"[Agent] Session running - AI Mode active\")\n    print(\"[Agent] - AI speaks to patient, nurse mic disabled\")\n    print(\"[Agent] - When nurse takes over: AI listens, generates diagnosis\")\n    print(f\"[Agent] Patient participant: {patient_participant.identity if patient_participant else 'None'}\")\n    print(f\"[Agent] Listening for patient speech...\")\n    \n    # CRITICAL: Periodic check to prevent agent from subscribing to its own audio (prevents echo)\n    async def periodic_anti_echo_check():\n        \"\"\"Periodically check and unsubscribe from agent's own audio tracks to prevent echo.\"\"\"\n        check_count = 0\n        try:\n            while True:\n                await asyncio.sleep(0.2)  # Check every 0.2 seconds - extremely aggressive prevention\n                check_count += 1\n                # Every 5 checks (1 second), log a summary\n                if check_count % 5 == 0:\n                    print(f\"[Agent] 🔍 Periodic anti-echo check #{check_count} (every 0.2s)\")\n                await unsubscribe_from_agent_audio_tracks()\n        except Exception as e:\n            print(f\"[Agent] Error in anti-echo check: {e}\")\n    \n    # Start anti-echo check immediately (before session starts)\n    anti_echo_task = asyncio.create_task(periodic_anti_echo_check())\n    print(\"[Agent] ✓✓✓ Started extremely aggressive anti-echo check (every 0.2s)\")\n    \n    # Also add periodic participant audit to detect duplicate agents\n    async def periodic_participant_audit():\n        \"\"\"Periodically audit all participants to detect duplicate agents or subscription issues.\"\"\"\n        try:\n            while True:\n                await asyncio.sleep(5)  # Check every 5 seconds\n                print(f\"[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍\")\n                print(f\"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}\")\n                print(f\"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}\")\n                \n                agent_count = 0\n                for participant in ctx.room.remote_participants.values():\n                    if not participant or not participant.identity:\n                        continue\n                    is_agent = \"agent\" in participant.identity.lower()\n                    if is_agent:\n                        agent_count += 1\n                        audio_tracks = {\n                            k: v for k, v in participant.track_publications.items() \n                            if v.kind == rtc.TrackKind.KIND_AUDIO\n                        }\n                        subscribed_tracks = sum(1 for t in audio_tracks.values() \n                                                if hasattr(t, 'subscribed') and t.subscribed)\n                        print(f\"[Agent] 🔍 AGENT FOUND: {participant.identity}\")\n                        print(f\"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}\")\n                        print(f\"[Agent] 🔍   - Subscribed tracks: {subscribed_tracks} (CAUSES ECHO IF > 0)\")\n                        if subscribed_tracks > 0:\n                            print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Agent {participant.identity} has {subscribed_tracks} subscribed audio track(s) - THIS CAUSES ECHO!\")\n                \n                if agent_count > 1:\n                    print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Found {agent_count} agents in room - this may cause echo!\")\n                print(f\"[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍\")\n        except Exception as e:\n            print(f\"[Agent] Error in participant audit: {e}\")\n    \n    # Start participant audit\n    asyncio.create_task(periodic_participant_audit())\n    print(\"[Agent] ✓ Started periodic participant audit (every 5s)\")\n    \n    # Periodic check to ensure patient audio tracks are subscribed\n    async def periodic_audio_check():\n        \"\"\"Periodically check and ensure patient audio tracks are subscribed.\"\"\"\n        try:\n            while True:\n                await asyncio.sleep(5)  # Check every 5 seconds\n                if not patient_participant:\n                    print(\"[Agent] ⚠️ Periodic check: No patient_participant object\")\n                    continue\n                \n                try:\n                    # Check if participant is still connected\n                    if not hasattr(patient_participant, 'track_publications'):\n                        print(\"[Agent] ⚠️ Periodic check: Patient participant has no track_publications attribute\")\n                        continue\n                    \n                    all_tracks = patient_participant.track_publications\n                    audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}\n                    \n                    if len(audio_tracks) == 0:\n                        print(\"[Agent] ⚠️ Periodic check: Patient has no audio tracks\")\n                        print(f\"[Agent]    Patient participant identity: {patient_participant.identity}\")\n                        print(f\"[Agent]    Total tracks: {len(all_tracks)}\")\n                        print(f\"[Agent]    This might mean:\")\n                        print(f\"[Agent]      1. Patient hasn't enabled microphone yet\")\n                        print(f\"[Agent]      2. Patient disconnected\")\n                        print(f\"[Agent]      3. Browser blocked microphone access\")\n                        continue\n                    \n                    # Log track status\n                    for track_sid, track_pub in audio_tracks.items():\n                        print(f\"[Agent] 📊 Periodic check: Track {track_sid}\")\n                        print(f\"[Agent]    muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n                        if track_pub.muted:\n                            print(f\"[Agent]    ⚠️ Track is MUTED - patient needs to unmute\")\n                        if not track_pub.subscribed:\n                            print(f\"[Agent]    ⚠️ Track is NOT subscribed\")\n                    \n                    for track_sid, track_pub in audio_tracks.items():\n                        if not track_pub.subscribed:\n                            print(f\"[Agent] ⚠️ Periodic check: Track {track_sid} not subscribed\")\n                            print(f\"[Agent]    (Tracks should auto-subscribe via RoomInputOptions)\")\n                        if track_pub.muted:\n                            print(f\"[Agent] ⚠️⚠️⚠️ CRITICAL: Patient audio track {track_sid} is MUTED!\")\n                            print(f\"[Agent] ⚠️ Patient microphone is muted - agent cannot hear patient speech\")\n                            print(f\"[Agent] ⚠️ Patient must unmute their microphone in the patient call window\")\n                            print(f\"[Agent] ⚠️ No conversation transcript will be generated while muted\")\n                            print(f\"[Agent] ⚠️ Auto-reports (summary/diagnosis) will NOT trigger without patient speech\")\n                except Exception as e:\n                    print(f\"[Agent] Error in periodic audio check: {e}\")\n        except asyncio.CancelledError:\n            print(\"[Agent] Periodic audio check cancelled\")\n            raise\n    \n    # Start periodic audio check\n    periodic_check_task = asyncio.create_task(periodic_audio_check())\n    print(\"[Agent] ✓ Started periodic audio subscription check\")\n    \n    # Verify patient has audio track\n    if patient_participant:\n        # Get all track publications and filter for audio\n        try:\n            all_tracks = patient_participant.track_publications\n            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent] Patient has {len(audio_tracks)} audio track(s)\")\n            for track_pub in audio_tracks.values():\n                print(f\"[Agent]   - Track: {track_pub.sid}, muted: {track_pub.muted}, subscribed: {track_pub.subscribed}\")\n            if len(audio_tracks) == 0:\n                print(\"[Agent] ⚠️ WARNING: Patient has no audio tracks! Make sure patient's microphone is enabled.\")\n                print(\"[Agent] Patient should click 'Start Call Audio' button and enable microphone\")\n        except AttributeError as e:\n            print(f\"[Agent] Note: Could not check audio tracks: {e}\")\n            print(\"[Agent] This is okay - tracks will be available when patient speaks\")\n    else:\n        print(\"[Agent] ⚠️ WARNING: No patient participant found!\")\n\n\nif __name__ == \"__main__\":\n    print(\"[Agent] ========================================\")\n    print(\"[Agent] Nurse Portal AI Voice Agent Starting...\")\n    print(\"[Agent] ========================================\")\n    print(f\"[Agent] OPENAI_API_KEY set: {bool(OPENAI_API_KEY)}\")\n    print(f\"[Agent] CLAUDE_API_KEY set: {bool(CLAUDE_API_KEY)}\")\n    print(\"[Agent] Waiting for job assignments from LiveKit...\")\n    print(\"[Agent] ========================================\")\n    agents.cli.run_app(agents.WorkerOptions(entrypoint_fnc=entrypoint))\n",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "I can see the issue! The transcription is not working because the agent is trying to use **OpenAI Whisper API** but it's **not capturing audio frames properly** from the patient. Looking at the logs, you can see:\n\nKey observations from the logs:\n1. ✅ Patient audio track exists (`TR_AM9YdGDc22zNFH`)\n2. ✅ Track is subscribed and not muted  \n3. ❌ **NO audio data is being received** (missing `🎵 AUDIO DATA RECEIVED FROM PATIENT` logs)\n\nThe problem is that the audio capture logic depends on the `track_subscribed` event, but **this event may not be firing** because the track was already subscribed before the handler was registered.\n\nLet me check the specific audio capture setup:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01TT5yFD2Skzw3xmjUm1mYmn",
        "name": "regex_search",
        "input": {
          "query": "capture_patient_audio_for_whisper",
          "searchIn": "agent/*.py"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01TT5yFD2Skzw3xmjUm1mYmn",
        "content": "Found 2 match(es) in 1 file(s) for \"capture_patient_audio_for_whisper\":\n\nagent/agent.py:\n  Line 1990: asyncio.create_task(capture_patient_audio_for_whisper(track))\n  Line 1995: async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):\n\nUse read_file with file path and line numbers to see full context.",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "The issue is clear now! The `capture_patient_audio_for_whisper` function is only called when `track_subscribed` event fires, but **the patient audio track is already subscribed when the agent starts**, so the event never fires.\n\n**Solution**: We need to manually trigger audio capture for already-subscribed tracks.\n\nLet me fix this:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01XtsjcAExY6FeywZPYawRqP",
        "name": "apply_diff",
        "input": {
          "path": "agent/agent.py",
          "search": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # Configure room input - listen to patient's audio\n    # RoomInputOptions tells the session which participant's audio to process\n    # Verify RealtimeModel is configured correctly\n    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n    print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n    print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n    print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n    print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n    print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")",
          "replace": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # CRITICAL FIX: Manually trigger audio capture for already-subscribed tracks\n    # The track_subscribed event won't fire for tracks that are already subscribed\n    print(\"[Agent] 🔍 Checking for already-subscribed patient audio tracks...\")\n    if patient_participant:\n        audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                       if v.kind == rtc.TrackKind.KIND_AUDIO}\n        for track_sid, track_pub in audio_tracks.items():\n            if track_pub.subscribed and hasattr(track_pub, 'track'):\n                print(f\"[Agent] 🎤 Found already-subscribed track {track_sid} - setting up Whisper audio capture\")\n                # Manually trigger audio capture for this track\n                asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n            elif track_pub.subscribed:\n                print(f\"[Agent] ⚠️ Track {track_sid} is subscribed but has no track object yet\")\n    \n    # Configure room input - listen to patient's audio\n    # RoomInputOptions tells the session which participant's audio to process\n    # Verify RealtimeModel is configured correctly\n    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n    print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n    print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n    print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n    print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n    print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01XtsjcAExY6FeywZPYawRqP",
        "content": "✅ Applied changes to agent/agent.py\nMatch type: lineTrimmed\nLine 2109: +13 -0",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Good! Now we need to make sure this happens **after** the `capture_patient_audio_for_whisper` function is defined. Let me check where that function is defined and move our fix to after the session starts:"
      },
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
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01LSjMUDtuG85d9GHKRPdfy4",
        "content": "Found 1 match(es) in 1 file(s) for \"async def capture_patient_audio_for_whisper\":\n\nagent/agent.py:\n  Line 1995: async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):\n\nUse read_file with file path and line numbers to see full context.",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Now let me check where the session.start() is called and add the fix right after it:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01C4i6FAbiPpcCqD4PwnGaXr",
        "name": "regex_search",
        "input": {
          "query": "await session\\.start\\(",
          "searchIn": "agent/agent.py",
          "includeContext": true
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01C4i6FAbiPpcCqD4PwnGaXr",
        "content": "Found 1 match(es) in 1 file(s) for \"await session\\.start\\(\":\n\nagent/agent.py:\n  Line 2209: await session.start(\n\nUse read_file with file path and line numbers to see full context.",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Perfect! Now let me add the fix right after session.start() completes:"
      },
      {
        "type": "tool_use",
        "id": "toolu_019kQxgmExUPsQxxwT1bMBtE",
        "name": "apply_diff",
        "input": {
          "path": "agent/agent.py",
          "search": "        print(f\"[Agent] ✓ Session.start() completed\")\n        print(\"[Agent] ✓ Session started successfully\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts\n        # Session.start() may cause auto-subscription to own audio, causing echo\n        print(\"[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...\")\n        print(\"[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍\")\n        await unsubscribe_from_agent_audio_tracks()\n        print(\"[Agent] ✓✓✓ Post-session-start anti-echo check completed\")",
          "replace": "        print(f\"[Agent] ✓ Session.start() completed\")\n        print(\"[Agent] ✓ Session started successfully\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts\n        # Session.start() may cause auto-subscription to own audio, causing echo\n        print(\"[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...\")\n        print(\"[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍\")\n        await unsubscribe_from_agent_audio_tracks()\n        print(\"[Agent] ✓✓✓ Post-session-start anti-echo check completed\")\n        \n        # CRITICAL FIX: Manually trigger audio capture for already-subscribed patient tracks\n        # The track_subscribed event won't fire for tracks that were already subscribed before the handler was registered\n        print(\"[Agent] 🎤🎤🎤 MANUALLY SETTING UP AUDIO CAPTURE FOR EXISTING PATIENT TRACKS 🎤🎤🎤\")\n        if patient_participant:\n            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                           if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent] Found {len(audio_tracks)} patient audio track(s)\")\n            for track_sid, track_pub in audio_tracks.items():\n                print(f\"[Agent] 🔍 Checking track {track_sid}: subscribed={track_pub.subscribed}\")\n                if track_pub.subscribed:\n                    # Check if track object is available\n                    if hasattr(track_pub, 'track') and track_pub.track:\n                        print(f\"[Agent] ✅ Track {track_sid} has track object - setting up Whisper audio capture\")\n                        asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n                    else:\n                        print(f\"[Agent] ⚠️ Track {track_sid} is subscribed but track object not available yet\")\n                        print(f\"[Agent] ⚠️ Waiting for track object...\")\n                        # Wait a bit for track object to become available\n                        await asyncio.sleep(1)\n                        if hasattr(track_pub, 'track') and track_pub.track:\n                            print(f\"[Agent] ✅ Track {track_sid} track object now available - setting up capture\")\n                            asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n                        else:\n                            print(f\"[Agent] ❌ Track {track_sid} track object still not available\")\n                else:\n                    print(f\"[Agent] ⚠️ Track {track_sid} is not subscribed yet\")\n        else:\n            print(\"[Agent] ⚠️ No patient participant found\")\n        print(\"[Agent] 🎤🎤🎤 AUDIO CAPTURE SETUP COMPLETE 🎤🎤🎤\")"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_019kQxgmExUPsQxxwT1bMBtE",
        "content": "✅ Applied changes to agent/agent.py\nMatch type: exact\nLine 2214: +30 -0",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Excellent! Now I also need to remove the duplicate fix I added earlier (before the function was defined). Let me remove that:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01KjGCKB4AtXLB5xc1qS1oMQ",
        "name": "apply_diff",
        "input": {
          "path": "agent/agent.py",
          "search": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # CRITICAL FIX: Manually trigger audio capture for already-subscribed tracks\n    # The track_subscribed event won't fire for tracks that are already subscribed\n    print(\"[Agent] 🔍 Checking for already-subscribed patient audio tracks...\")\n    if patient_participant:\n        audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                       if v.kind == rtc.TrackKind.KIND_AUDIO}\n        for track_sid, track_pub in audio_tracks.items():\n            if track_pub.subscribed and hasattr(track_pub, 'track'):\n                print(f\"[Agent] 🎤 Found already-subscribed track {track_sid} - setting up Whisper audio capture\")\n                # Manually trigger audio capture for this track\n                asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n            elif track_pub.subscribed:\n                print(f\"[Agent] ⚠️ Track {track_sid} is subscribed but has no track object yet\")\n    \n    # Configure room input - listen to patient's audio",
          "replace": "    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # Configure room input - listen to patient's audio"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01KjGCKB4AtXLB5xc1qS1oMQ",
        "content": "✅ Applied changes to agent/agent.py\nMatch type: exact\nLine 2109: +0 -14",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Perfect! Now let's verify the changes and check for any Python syntax errors:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01Xavccm4MZ6No93Nw3E2MHe",
        "name": "execute_command",
        "input": {
          "command": "cd agent && python -m py_compile agent.py"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01Xavccm4MZ6No93Nw3E2MHe",
        "content": "ERROR: Command failed: 'python' is not recognized as an internal or external command,\r\noperable program or batch file.\n\nCommand failed: cd agent && python -m py_compile agent.py\n'python' is not recognized as an internal or external command,\r\noperable program or batch file.\r\n",
        "is_error": true
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Let me try with python3:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01S2uitVWeqKx3QDEfbtgvYu",
        "name": "execute_command",
        "input": {
          "command": "cd agent && python3 -m py_compile agent.py"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01S2uitVWeqKx3QDEfbtgvYu",
        "content": "ERROR: Command failed: 'python3' is not recognized as an internal or external command,\r\noperable program or batch file.\n\nCommand failed: cd agent && python3 -m py_compile agent.py\n'python3' is not recognized as an internal or external command,\r\noperable program or batch file.\r\n",
        "is_error": true
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Let me check the workspace to find the correct Python command:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01AKBAHiouQzxLDftNCj2Vw4",
        "name": "execute_command",
        "input": {
          "command": "where python"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01AKBAHiouQzxLDftNCj2Vw4",
        "content": "ERROR: Command failed: 'where' is not recognized as an internal or external command,\r\noperable program or batch file.\n\nCommand failed: where python\n'where' is not recognized as an internal or external command,\r\noperable program or batch file.\r\n",
        "is_error": true
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Let me check if there's a requirements file to see what we're working with:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01177NNX77o4J6wPAfD9fmTK",
        "name": "list_directory",
        "input": {
          "path": "agent"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01177NNX77o4J6wPAfD9fmTK",
        "content": "📁 Directory: agent\nPath: d:\\office work\\demo\\agent\n\nFiles and Directories:\n  FILE: .env.local\n  FILE: agent.py\n  FILE: README.md\n  FILE: requirements.txt\n\n🔍 Intelligent Analysis:\n\n💡 Suggested Actions:\n  1. Read requirements.txt to see Python dependencies\n  2. Check for virtual environment activation",
        "is_error": false
      }
    ]
  },
  {
    "role": "user",
    "content": "File: d:\\office work\\demo\\agent\\agent.py\nLanguage: python\nContext around cursor:\n```python\n\"\"\"\nNurse Portal AI Voice Agent\nUsing OpenAI Realtime API for speech-to-speech (faster, more natural)\n\nDocumentation:\n- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime\n- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/\n\nModes:\n1. AI Mode (default): AI speaks to patient, nurse mic disabled\n2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis\n```\n\nQuestion: PS D:\\office work\\demo\\agent> uv run agent.py dev\n  File \"D:\\office work\\demo\\agent\\agent.py\", line 2110\n    await ensure_patient_audio_subscription()\n    ^^^^^\nSyntaxError: expected 'except' or 'finally' block"
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "I see the syntax error! It looks like there's a `try` block without a matching `except` or `finally`. Let me search for the problematic try block:"
      },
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
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01Nt9GjmMeLWSimNT8fCCuuL",
        "content": "No matches found for \"try:\\s*\\n.*await ensure_patient_audio_subscription\"\n\nSearched in: d:\\office work\\demo\n\nTips:\n  - Check spelling and try different keywords\n  - Use simpler patterns (e.g., 'User' instead of 'class User')\n  - For files: try '*.prisma' or 'schema.prisma'\n  - For content: try partial words or common terms",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Let me check around line 2110:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01HVYeH6H4vgy9aA5k8nKsAK",
        "name": "regex_search",
        "input": {
          "query": "ensure_patient_audio_subscription",
          "searchIn": "agent/agent.py",
          "includeContext": true
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01HVYeH6H4vgy9aA5k8nKsAK",
        "content": "Found 4 match(es) in 1 file(s) for \"ensure_patient_audio_subscription\":\n\nagent/agent.py:\n  Line 1692: async def ensure_patient_audio_subscription():\n  Line 2096: await ensure_patient_audio_subscription()\n  Line 2110: await ensure_patient_audio_subscription()\n  Line 2282: await ensure_patient_audio_subscription()\n\nUse read_file with file path and line numbers to see full context.",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Let me read the area around line 2110 to see the try block:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01TS53FQTzHABvDM7qP3YnwY",
        "name": "read_file",
        "input": {
          "path": "agent/agent.py"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01TS53FQTzHABvDM7qP3YnwY",
        "content": "\"\"\"\nNurse Portal AI Voice Agent\nUsing OpenAI Realtime API for speech-to-speech (faster, more natural)\n\nDocumentation:\n- OpenAI Realtime API: https://platform.openai.com/docs/guides/realtime\n- LiveKit Agents Integration: https://docs.livekit.io/agents/integrations/openai/realtime/\n\nModes:\n1. AI Mode (default): AI speaks to patient, nurse mic disabled\n2. Nurse Take Over: AI listens silently, nurse speaks to patient, generates diagnosis\n\nConfiguration:\n- Model: gpt-4o-realtime-preview (OpenAI Realtime API)\n- Voice: shimmer (natural English voice)\n- Instructions: Set via Agent class (not RealtimeModel)\n- VAD: Silero for voice activity detection\n\"\"\"\n\nfrom dotenv import load_dotenv\nimport os\nimport json\nimport asyncio\nimport httpx\nimport time\nimport io\nimport wave\nfrom typing import Optional\n\nfrom livekit import agents, rtc\nfrom livekit.agents import AgentSession, Agent, RoomInputOptions\nfrom livekit.plugins import openai as livekit_openai, silero\nimport openai  # Direct OpenAI client for Whisper API\n\nload_dotenv(\".env.local\")\n\nCLAUDE_API_KEY = os.getenv(\"CLAUDE_API_KEY\")\nOPENAI_API_KEY = os.getenv(\"OPENAI_API_KEY\")\n\n# Check for required API keys\nif not OPENAI_API_KEY:\n    print(\"[Agent] WARNING: OPENAI_API_KEY not set! Agent will not be able to respond.\")\n    print(\"[Agent] Please set OPENAI_API_KEY in your .env.local file\")\n\n# Initialize OpenAI client for Whisper transcription\nopenai_client = None\nif OPENAI_API_KEY:\n    openai_client = openai.AsyncOpenAI(api_key=OPENAI_API_KEY)\n    print(\"[Agent] ✓ OpenAI client initialized for Whisper transcription\")\nelse:\n    print(\"[Agent] ⚠️ OpenAI client not initialized - Whisper transcription will not work\")\n\nasync def _generate_json_with_openai(system_prompt: str, user_content: str, *, model: str = \"gpt-4o-mini\", max_tokens: int = 1024) -> dict | None:\n    \"\"\"Generate a JSON object using OpenAI Chat Completions (fallback when Claude is not available).\"\"\"\n    if not OPENAI_API_KEY:\n        print(\"[Agent] OPENAI_API_KEY not set, cannot use OpenAI fallback for JSON generation\")\n        return None\n\n    try:\n        async with httpx.AsyncClient() as client:\n            resp = await client.post(\n                \"https://api.openai.com/v1/chat/completions\",\n                headers={\n                    \"Authorization\": f\"Bearer {OPENAI_API_KEY}\",\n                    \"Content-Type\": \"application/json\",\n                },\n                json={\n                    \"model\": model,\n                    \"messages\": [\n                        {\"role\": \"system\", \"content\": system_prompt},\n                        {\"role\": \"user\", \"content\": user_content},\n                    ],\n                    \"response_format\": {\"type\": \"json_object\"},\n                    \"temperature\": 0.2,\n                    \"max_tokens\": max_tokens,\n                },\n                timeout=30.0,\n            )\n            data = resp.json()\n            content = (\n                data.get(\"choices\", [{}])[0]\n                .get(\"message\", {})\n                .get(\"content\")\n            )\n            if content:\n                return json.loads(content)\n    except Exception as e:\n        print(f\"[Agent] OpenAI JSON fallback error: {e}\")\n\n    return None\n\n\n# ---------- Claude helper for differential diagnosis ----------\n\nasync def generate_differential_diagnosis(transcript: list[str], patient_data: dict) -> dict | None:\n    \"\"\"Call Claude to generate differential diagnosis based on symptoms.\"\"\"\n    if not CLAUDE_API_KEY and not OPENAI_API_KEY:\n        print(\"[Agent] No Claude/OpenAI key available, skipping differential diagnosis\")\n        return None\n\n    system_prompt = \"\"\"You are a clinical decision support assistant.\nBased on the patient's symptoms, medical history, and vitals, generate a differential diagnosis.\n\nReturn ONLY valid JSON in this exact schema:\n{\n  \"identified_symptoms\": [\"symptom1\", \"symptom2\"],\n  \"differential_diagnosis\": [\n    {\n      \"condition\": \"Condition Name\",\n      \"probability\": \"high/medium/low\",\n      \"reasoning\": \"Brief explanation why this condition is considered\",\n      \"red_flags\": [\"any urgent warning signs\"]\n    }\n  ],\n  \"recommended_tests\": [\"test1\", \"test2\"],\n  \"urgency_level\": \"routine/urgent/emergent\",\n  \"clinical_notes\": \"Brief note for the nurse\"\n}\n\nConsider:\n- Patient's age and existing conditions\n- Current medications (drug interactions)\n- Known allergies\n- Current vitals (abnormalities)\n- Symptom onset and progression\n- Red flags requiring immediate attention\n\nList up to 5 most likely conditions in order of probability.\"\"\"\n\n    user_content = f\"\"\"\n=== PATIENT DATA ===\nName: {patient_data.get('patientName', 'Unknown')}\nAge: {patient_data.get('patientAge', 'Unknown')}\nKnown Conditions: {', '.join(patient_data.get('conditions', [])) or 'None'}\n\n=== CURRENT VITALS ===\nBlood Pressure: {patient_data.get('vitals', {}).get('bp', 'N/A')} mmHg\nBlood Sugar: {patient_data.get('vitals', {}).get('sugar', 'N/A')} mg/dL\nHeart Rate: {patient_data.get('vitals', {}).get('heartRate', 'N/A')} bpm\nSpO2: {patient_data.get('vitals', {}).get('spo2', 'N/A')}%\n\n=== MEDICAL HISTORY ===\nMedications: {', '.join(patient_data.get('medicalHistory', {}).get('medications', [])) or 'None'}\nAllergies: {', '.join(patient_data.get('medicalHistory', {}).get('allergies', [])) or 'None'}\nPrevious Notes: {patient_data.get('medicalHistory', {}).get('notes', 'None')}\n\n=== CONVERSATION TRANSCRIPT ===\n{chr(10).join(transcript)}\n\nBased on the symptoms discussed in the conversation, provide a differential diagnosis.\n\"\"\"\n\n    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.\n    if CLAUDE_API_KEY:\n        try:\n            async with httpx.AsyncClient() as client:\n                resp = await client.post(\n                    \"https://api.anthropic.com/v1/messages\",\n                    headers={\n                        \"x-api-key\": CLAUDE_API_KEY,\n                        \"content-type\": \"application/json\",\n                        \"anthropic-version\": \"2023-06-01\",\n                    },\n                    json={\n                        \"model\": \"claude-sonnet-4-20250514\",\n                        \"max_tokens\": 1024,\n                        \"system\": system_prompt,\n                        \"messages\": [{\"role\": \"user\", \"content\": user_content}],\n                    },\n                    timeout=30.0,\n                )\n                data = resp.json()\n                text_block = next((c for c in data.get(\"content\", []) if c.get(\"type\") == \"text\"), None)\n                if text_block and text_block.get(\"text\"):\n                    return json.loads(text_block[\"text\"])\n        except Exception as e:\n            print(f\"[Agent] Differential diagnosis error (Claude): {e}\")\n\n    # OpenAI fallback\n    return await _generate_json_with_openai(system_prompt, user_content, model=\"gpt-4o-mini\", max_tokens=1200)\n\n    return None\n\n\n# ---------- Claude helper for structured summary ----------\n\nasync def build_summary_with_claude(transcript: list[str], patient_data: dict) -> dict | None:\n    \"\"\"Call Claude to generate a structured symptom summary.\"\"\"\n    if not CLAUDE_API_KEY and not OPENAI_API_KEY:\n        print(\"[Agent] No Claude/OpenAI key available, skipping summary\")\n        return None\n\n    system_prompt = \"\"\"\nYou are a clinical symptom-collection assistant.\nReturn ONLY valid JSON in this schema, no extra keys or comments:\n{\n  \"chief_complaint\": \"\",\n  \"symptoms\": [],\n  \"onset\": \"\",\n  \"severity\": \"\",\n  \"risk_flags\": [],\n  \"recommended_attention\": \"\"\n}\n\"\"\"\n\n    user_content = f\"\"\"\nPatient Data: {json.dumps(patient_data)}\n\nTranscript:\n{chr(10).join(transcript)}\n\"\"\"\n\n    # Prefer Claude if configured, otherwise fall back to OpenAI JSON mode.\n    if CLAUDE_API_KEY:\n        try:\n            async with httpx.AsyncClient() as client:\n                resp = await client.post(\n                    \"https://api.anthropic.com/v1/messages\",\n                    headers={\n                        \"x-api-key\": CLAUDE_API_KEY,\n                        \"content-type\": \"application/json\",\n                        \"anthropic-version\": \"2023-06-01\",\n                    },\n                    json={\n                        \"model\": \"claude-sonnet-4-20250514\",\n                        \"max_tokens\": 512,\n                        \"system\": system_prompt,\n                        \"messages\": [{\"role\": \"user\", \"content\": user_content}],\n                    },\n                    timeout=30.0,\n                )\n                data = resp.json()\n                text_block = next((c for c in data.get(\"content\", []) if c.get(\"type\") == \"text\"), None)\n                if text_block and text_block.get(\"text\"):\n                    return json.loads(text_block[\"text\"])\n        except Exception as e:\n            print(f\"[Agent] Claude summary error (Claude): {e}\")\n\n    # OpenAI fallback\n    return await _generate_json_with_openai(system_prompt, user_content, model=\"gpt-4o-mini\", max_tokens=700)\n\n    return None\n\n\n# ---------- Build context-aware instructions ----------\n\ndef build_agent_instructions(patient_data: dict) -> str:\n    \"\"\"Build dynamic instructions with patient context.\"\"\"\n    \n    name = patient_data.get(\"patientName\", \"the patient\")\n    age = patient_data.get(\"patientAge\", \"unknown\")\n    conditions = patient_data.get(\"conditions\", [])\n    vitals = patient_data.get(\"vitals\", {})\n    history = patient_data.get(\"medicalHistory\", {})\n    \n    # Format conditions\n    conditions_str = \", \".join(conditions) if conditions else \"None recorded\"\n    \n    # Format vitals\n    vitals_str = f\"\"\"\n    - Blood Pressure: {vitals.get('bp', 'N/A')} mmHg\n    - Blood Sugar: {vitals.get('sugar', 'N/A')} mg/dL\n    - Heart Rate: {vitals.get('heartRate', 'N/A')} bpm\n    - SpO2: {vitals.get('spo2', 'N/A')}%\"\"\"\n    \n    # Format medical history\n    medications = history.get(\"medications\", [])\n    medications_str = \", \".join(medications) if medications else \"None\"\n    \n    allergies = history.get(\"allergies\", [])\n    allergies_str = \", \".join(allergies) if allergies else \"None known\"\n    \n    last_visit = history.get(\"lastVisit\", \"Unknown\")\n    notes = history.get(\"notes\", \"No notes available\")\n    \n    instructions = f\"\"\"You are a clinical symptom-collection assistant for a nurse portal.\n\nCRITICAL LANGUAGE REQUIREMENT: You MUST speak ONLY in English. All your responses must be in clear, natural English. Do not use any other language.\n\n=== PATIENT INFORMATION ===\nName: {name}\nAge: {age} years old\nKnown Conditions: {conditions_str}\n\n=== CURRENT VITALS ===\n{vitals_str}\n\n=== MEDICAL HISTORY ===\nLast Visit: {last_visit}\nCurrent Medications: {medications_str}\nKnown Allergies: {allergies_str}\nPrevious Notes: {notes}\n\n=== YOUR ROLE ===\n1. ALWAYS speak in English only. Never switch languages.\n2. You have full access to the patient's medical history shown above.\n3. Reference their existing conditions and medications when relevant.\n4. Be aware of their allergies when discussing any treatments.\n5. Ask focused questions to understand their CURRENT symptoms.\n6. Compare new symptoms with their known conditions.\n7. Do NOT diagnose or prescribe - you are collecting information for the nurse.\n8. Be empathetic but efficient.\n9. Keep responses brief and conversational.\n10. Pause immediately if the nurse takes over.\n11. Your responses should be natural speech without formatting, emojis, or special characters.\n12. If the patient is silent or muted, wait patiently. Do not fill silence with unnecessary speech.\n\nRemember: You already know their history. Start by acknowledging them and asking about their current concerns. SPEAK ONLY IN ENGLISH.\"\"\"\n\n    return instructions\n\n\ndef build_initial_greeting(patient_data: dict) -> str:\n    \"\"\"Build a personalized initial greeting based on patient data.\"\"\"\n    \n    name = patient_data.get(\"patientName\", \"there\")\n    conditions = patient_data.get(\"conditions\", [])\n    history = patient_data.get(\"medicalHistory\", {})\n    last_visit = history.get(\"lastVisit\", None)\n    \n    # Build context-aware greeting instructions - MUST BE IN ENGLISH\n    greeting = \"SPEAK IN ENGLISH ONLY. \"\n    greeting += f\"Greet {name} warmly by name in English. \"\n    greeting += \"Introduce yourself as the AI assistant helping the nurse today. \"\n    \n    if last_visit:\n        greeting += f\"Mention that you can see their last visit was on {last_visit}. \"\n    \n    if conditions:\n        condition_mention = conditions[0] if len(conditions) == 1 else \"their conditions\"\n        greeting += f\"Acknowledge that you're aware of their medical history including {condition_mention}. \"\n    \n    greeting += \"Ask what brings them in today or how they're feeling. \"\n    greeting += \"Keep it warm but brief - one or two sentences max. Remember: ENGLISH ONLY.\"\n    \n    return greeting\n\n\n# ---------- Nurse Assistant Agent ----------\n\nclass NurseAssistant(Agent):\n    def __init__(self, patient_data: dict) -> None:\n        # Build context-aware instructions with patient data\n        instructions = build_agent_instructions(patient_data)\n        \n        super().__init__(instructions=instructions)\n        \n        self.transcript: list[str] = []\n        self.patient_data: dict = patient_data\n        self.paused: bool = False  # True when nurse has taken over\n        self.nurse_speaking: bool = False  # For auto-silence feature\n        self.last_diagnosis_count: int = 0\n        self.diagnosis_in_progress: bool = False\n        self.takeover_transcript_start: int = 0  # Track where nurse takeover started\n        self.last_summary_count: int = 0\n        self.summary_in_progress: bool = False\n        self.last_report_ts: float = 0.0\n\n\n# ---------- Agent Entrypoint ----------\n\nasync def entrypoint(ctx: agents.JobContext):\n    \"\"\"Main agent session handler using OpenAI Realtime API.\"\"\"\n    print(f\"[Agent] ===== ENTRYPOINT CALLED =====\")\n    # IMPORTANT: Connect to the room as the very first async operation.\n    # LiveKit expects job_ctx.connect() to be called promptly.\n    # Use SUBSCRIBE_NONE to prevent subscribing to all audio (including other agents)\n    # We'll manually subscribe only to patient/nurse audio\n    await ctx.connect(auto_subscribe=agents.AutoSubscribe.SUBSCRIBE_NONE)\n    print(f\"[Agent] ✓ Connected to room: {ctx.room.name}\")\n    print(f\"[Agent] ⚠️ Using SUBSCRIBE_NONE to prevent subscribing to agent audio (prevents echo)\")\n\n\n    # --- Prevent double agent: check for existing agent participants ---\n    # IMPORTANT: Only check for speaking agents, not transcription-only services\n    # Transcription models don't create speaking participants, so they're safe\n    local_participant = getattr(ctx.room, \"local_participant\", None)\n    my_identity = local_participant.identity if local_participant else None\n    print(f\"[Agent] 🔍 Checking for existing agents. My identity: {my_identity}\")\n    print(f\"[Agent] 🔍 Remote participants: {[p.identity for p in ctx.room.remote_participants.values()]}\")\n    \n    # Only check for agents that can SPEAK (not transcription-only services)\n    # Look for participants with \"agent\" in identity that are NOT transcription services\n    agent_participants = []\n    for p in ctx.room.remote_participants.values():\n        if not p.identity:\n            continue\n        # Skip if it's our own identity\n        if my_identity and p.identity == my_identity:\n            continue\n        # Check if it's an agent (but not a transcription-only service)\n        identity_lower = p.identity.lower()\n        if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n            agent_participants.append(p)\n            print(f\"[Agent] 🔍 Found potential agent: {p.identity}\")\n    \n    if agent_participants:\n        print(\"[Agent] ❌ Another speaking agent participant is already present in the room! Only one agent instance is allowed.\")\n        print(f\"[Agent] Found agent(s): {[p.identity for p in agent_participants]}\")\n        print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n        # Gracefully exit by raising SystemExit (allows cleanup)\n        raise SystemExit(\"Double agent detected - exiting to prevent double voice\")\n    else:\n        print(\"[Agent] ✅ No conflicting agents found. Proceeding with agent initialization.\")\n\n    # Safe room diagnostics after connection\n    try:\n        # Room.sid might be a property or coroutine, handle both cases\n        room_sid = ctx.room.name  # Use room name instead of sid to avoid coroutine issue\n    except Exception as e:\n        room_sid = f\"<error reading room name: {e}>\"\n    print(f\"[Agent] Room Name: {room_sid}\")\n    print(f\"[Agent] Current participants: {[p.identity for p in ctx.room.remote_participants.values()]}\")\n\n    # Set agent identity to be easily identifiable\n    local_participant = getattr(ctx.room, \"local_participant\", None)\n    \n    # CRITICAL: Log all participants and their audio tracks to debug double voice\n    print(f\"[Agent] 🔍🔍🔍 INITIAL PARTICIPANT AUDIO TRACK AUDIT 🔍🔍🔍\")\n    print(f\"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}\")\n    for participant in ctx.room.remote_participants.values():\n        if not participant or not participant.identity:\n            continue\n        audio_tracks = {\n            k: v for k, v in participant.track_publications.items() \n            if v.kind == rtc.TrackKind.KIND_AUDIO\n        }\n        is_agent = \"agent\" in participant.identity.lower()\n        print(f\"[Agent] 🔍 Participant: {participant.identity} (Agent: {is_agent})\")\n        print(f\"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}\")\n        for track_sid, track_pub in audio_tracks.items():\n            subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed if hasattr(track_pub, 'subscribed') else 'N/A'\n            print(f\"[Agent] 🔍   - Track {track_sid}: subscribed={subscribed}, muted={track_pub.muted}\")\n    print(f\"[Agent] 🔍🔍🔍 END INITIAL AUDIT 🔍🔍🔍\")\n    if local_participant:\n        agent_identity = local_participant.identity\n        print(f\"[Agent] Local participant identity: {agent_identity}\")\n        print(f\"[Agent] Agent should be visible as: {agent_identity}\")\n        # Make sure agent is visible by setting metadata (best-effort)\n        try:\n            await local_participant.set_metadata(\"AI Assistant\")\n            print(\"[Agent] ✓ Set agent metadata for visibility\")\n        except Exception as e:\n            print(f\"[Agent] Note: Could not set metadata: {e}\")\n        \n        # CRITICAL: Unsubscribe from agent's own audio tracks to prevent echo/feedback\n        # The agent should NOT listen to its own voice output\n        # This will be called immediately and also periodically\n        try:\n            agent_audio_tracks = {\n                k: v for k, v in local_participant.track_publications.items() \n                if v.kind == rtc.TrackKind.KIND_AUDIO\n            }\n            for track_sid, track_pub in agent_audio_tracks.items():\n                # LocalTrackPublication doesn't have 'subscribed' - skip local tracks\n                if hasattr(track_pub, 'subscribed') and track_pub.subscribed:\n                    try:\n                        if hasattr(track_pub, 'set_subscribed'):\n                            result = track_pub.set_subscribed(False)\n                            # If it returns a coroutine, await it; otherwise it's synchronous\n                            if result is not None:\n                                try:\n                                    await result\n                                except TypeError:\n                                    # Not awaitable, that's fine - it's synchronous\n                                    pass\n                            print(f\"[Agent] 🔇🔇🔇 Initial: Unsubscribed from own audio track {track_sid} to prevent echo\")\n                    except Exception:\n                        # Silently handle errors\n                        pass\n        except Exception as e:\n            print(f\"[Agent] Note: Could not unsubscribe from own audio tracks: {e}\")\n    else:\n        print(\"[Agent] ⚠️ WARNING: No local participant after connect!\")\n\n    # Load full patient data from room metadata\n    patient_data = {\n        \"patientName\": \"Patient\",\n        \"patientAge\": 0,\n        \"conditions\": [],\n        \"vitals\": {\"bp\": 0, \"sugar\": 0, \"heartRate\": 0, \"spo2\": 0},\n        \"medicalHistory\": {\n            \"lastVisit\": \"\",\n            \"medications\": [],\n            \"allergies\": [],\n            \"notes\": \"\"\n        }\n    }\n    \n    if ctx.room.metadata:\n        try:\n            meta = json.loads(ctx.room.metadata)\n            # Update with available data\n            if \"patientName\" in meta:\n                patient_data[\"patientName\"] = meta[\"patientName\"]\n            if \"patientAge\" in meta:\n                patient_data[\"patientAge\"] = meta[\"patientAge\"]\n            if \"conditions\" in meta:\n                patient_data[\"conditions\"] = meta[\"conditions\"]\n            if \"vitals\" in meta:\n                patient_data[\"vitals\"] = meta[\"vitals\"]\n            if \"medicalHistory\" in meta:\n                patient_data[\"medicalHistory\"] = meta[\"medicalHistory\"]\n            \n            print(f\"[Agent] Loaded patient data: {patient_data['patientName']}, age {patient_data['patientAge']}\")\n            print(f\"[Agent] Conditions: {patient_data['conditions']}\")\n            print(f\"[Agent] Vitals: {patient_data['vitals']}\")\n            print(f\"[Agent] Medications: {patient_data['medicalHistory'].get('medications', [])}\")\n        except json.JSONDecodeError:\n            print(\"[Agent] Failed to parse room metadata\")\n\n    # Create agent with patient context\n    agent = NurseAssistant(patient_data)\n\n    # Function to generate and send structured summary (during call and at end)\n    async def send_summary(reason: str = \"auto\"):\n        \"\"\"Generate and send a structured symptom summary.\"\"\"\n        if agent.summary_in_progress:\n            print(f\"[Agent] ⏸️ Summary already in progress, skipping\")\n            return\n        if len(agent.transcript) < 2:\n            print(f\"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping summary\")\n            return\n\n        agent.summary_in_progress = True\n        print(f\"[Agent] 🔄 Generating symptom summary (reason: {reason})...\")\n        print(f\"[Agent] Transcript length: {len(agent.transcript)}\")\n\n        summary = await build_summary_with_claude(agent.transcript, agent.patient_data)\n\n        if not summary:\n            print(\"[Agent] ⚠️ Summary generation returned None/empty\")\n            agent.summary_in_progress = False\n            return\n            \n        if not ctx.room.local_participant:\n            print(\"[Agent] ⚠️ No local participant, cannot publish\")\n            agent.summary_in_progress = False\n            return\n\n        payload = json.dumps({\n            \"type\": \"ai_summary\",\n            \"summary\": summary,\n            \"reason\": reason,\n            \"is_partial\": reason != \"final\",\n        }).encode(\"utf-8\")\n        \n        print(f\"[Agent] 📤 Publishing ai_summary payload ({len(payload)} bytes)\")\n        try:\n            # Try with topic parameter\n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=True,\n                topic=\"lk-chat\"\n            )\n            print(f\"[Agent] ✅ Published ai_summary to room (topic: lk-chat, reason: {reason})\")\n            print(f\"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error publishing summary: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            # Try without topic as fallback\n            try:\n                await ctx.room.local_participant.publish_data(payload, reliable=True)\n                print(\"[Agent] ✅ Published ai_summary without topic (fallback)\")\n            except Exception as e2:\n                print(f\"[Agent] ❌ Fallback publish also failed: {e2}\")\n\n        agent.summary_in_progress = False\n        agent.last_summary_count = len(agent.transcript)\n\n    # Function to generate and send differential diagnosis\n    async def send_diagnosis(reason: str = \"auto\"):\n        \"\"\"Generate and send differential diagnosis.\"\"\"\n        if agent.diagnosis_in_progress:\n            print(f\"[Agent] ⏸️ Diagnosis already in progress, skipping\")\n            return\n        \n        if len(agent.transcript) < 2:\n            print(f\"[Agent] ⏸️ Transcript too short ({len(agent.transcript)} < 2), skipping diagnosis\")\n            return\n            \n        agent.diagnosis_in_progress = True\n        print(f\"[Agent] 🔄 Generating differential diagnosis (reason: {reason})...\")\n        print(f\"[Agent] Transcript length: {len(agent.transcript)}\")\n        \n        diagnosis = await generate_differential_diagnosis(\n            agent.transcript,\n            agent.patient_data,\n        )\n        \n        if not diagnosis:\n            print(\"[Agent] ⚠️ Diagnosis generation returned None/empty\")\n            agent.diagnosis_in_progress = False\n            return\n            \n        if not ctx.room.local_participant:\n            print(\"[Agent] ⚠️ No local participant, cannot publish\")\n            agent.diagnosis_in_progress = False\n            return\n        \n        payload = json.dumps({\n            \"type\": \"differential_diagnosis\",\n            \"diagnosis\": diagnosis,\n            \"reason\": reason\n        }).encode(\"utf-8\")\n        \n        print(f\"[Agent] 📤 Publishing differential_diagnosis payload ({len(payload)} bytes)\")\n        try:\n            # Try with topic parameter\n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=True,\n                topic=\"lk-chat\"\n            )\n            dx_list = diagnosis.get('differential_diagnosis', [])\n            print(f\"[Agent] ✅ Sent differential diagnosis: {len(dx_list)} conditions (topic: lk-chat, reason: {reason})\")\n            \n            # Log the diagnosis\n            for i, dx in enumerate(dx_list[:3]):\n                print(f\"[Agent]   {i+1}. {dx.get('condition')} ({dx.get('probability')})\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error publishing diagnosis: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            # Try without topic as fallback\n            try:\n                await ctx.room.local_participant.publish_data(payload, reliable=True)\n                print(\"[Agent] ✅ Published differential_diagnosis without topic (fallback)\")\n            except Exception as e2:\n                print(f\"[Agent] ❌ Fallback publish also failed: {e2}\")\n        \n        agent.diagnosis_in_progress = False\n        agent.last_diagnosis_count = len(agent.transcript)\n\n    # Function to check if we should auto-generate in-call reports (summary + diagnosis)\n    async def check_auto_reports():\n        \"\"\"Auto-send summary + differential diagnosis during the call when enough Q&A is collected.\"\"\"\n        print(f\"[Agent] 🔍 ===== AUTO-REPORT CHECK STARTED =====\")\n        \n        if agent.paused:\n            print(\"[Agent] ⏸️ Auto-report check skipped (agent paused)\")\n            return\n\n        # Require some Q&A first (prevents firing too early)\n        patient_messages = [t for t in agent.transcript if t.startswith(\"PATIENT:\")]\n        ai_messages = [t for t in agent.transcript if t.startswith(\"AI:\")]\n        \n        print(f\"[Agent] 📊 Stats: {len(patient_messages)} patient msgs, {len(ai_messages)} AI msgs, {len(agent.transcript)} total\")\n        print(f\"[Agent] 📊 Last report time: {agent.last_report_ts} (current: {time.time()})\")\n        print(f\"[Agent] 📊 Last summary count: {agent.last_summary_count}, Last diagnosis count: {agent.last_diagnosis_count}\")\n        \n        if len(patient_messages) < 2 or len(ai_messages) < 1:\n            print(f\"[Agent] ⏸️ Auto-report check: Not enough Q&A yet (need 2+ patient, 1+ AI)\")\n            print(f\"[Agent]    Current: {len(patient_messages)} patient, {len(ai_messages)} AI\")\n            return\n\n        # Minimum transcript size before we start reporting\n        current_count = len(agent.transcript)\n        if current_count < 6:\n            print(f\"[Agent] ⏸️ Auto-report check: Transcript too short ({current_count} < 6)\")\n            return\n\n        # Cooldown so we don't spam nurse / APIs\n        now = time.time()\n        time_since_last = now - agent.last_report_ts\n        if time_since_last < 20:\n            print(f\"[Agent] ⏸️ Auto-report check: Cooldown active ({time_since_last:.1f}s < 20s)\")\n            return\n\n        # Only send if there are meaningful new messages since last report\n        last_any = min(agent.last_summary_count if agent.last_summary_count is not None else current_count, \n                      agent.last_diagnosis_count if agent.last_diagnosis_count is not None else current_count)\n        new_messages = current_count - last_any\n        if new_messages <= 2:\n            print(f\"[Agent] ⏸️ Auto-report check: Not enough new messages ({new_messages} <= 2)\")\n            print(f\"[Agent]    Last report was at count {last_any}, current is {current_count}\")\n            return\n\n        agent.last_report_ts = now\n        print(\"[Agent] ✅✅✅ AUTO-REPORT TRIGGER REACHED ✅✅✅\")\n        print(f\"[Agent]   Transcript: {current_count} messages, {len(patient_messages)} from patient\")\n        print(f\"[Agent]   New messages since last report: {new_messages}\")\n        print(f\"[Agent]   Calling send_summary() and send_diagnosis()...\")\n        \n        try:\n            await asyncio.gather(\n                send_summary(\"auto\"),\n                send_diagnosis(\"auto\"),\n            )\n            print(\"[Agent] ✅✅✅ AUTO-REPORT COMPLETE ✅✅✅\")\n        except Exception as e:\n            print(f\"[Agent] ❌❌❌ AUTO-REPORT ERROR: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n\n    # Handle data messages from the nurse\n    async def process_data(data: rtc.DataPacket):\n        \"\"\"Async helper to process incoming data messages.\"\"\"\n        try:\n            msg_text = data.data.decode(\"utf-8\")\n            print(f\"[Agent] 📨📨📨 RECEIVED DATA MESSAGE FROM NURSE 📨📨📨\")\n            print(f\"[Agent] 📨 Raw message: {msg_text}\")\n            msg = json.loads(msg_text)\n            print(f\"[Agent] 📨 Parsed - type: '{msg.get('type')}', role: '{msg.get('role')}'\")\n\n            if msg.get(\"type\") == \"ai_control\" and msg.get(\"role\") == \"nurse\":\n                was_paused = agent.paused\n                agent.paused = msg.get(\"paused\", False)\n                print(f\"[Agent] Nurse control – paused: {agent.paused}\")\n                \n                if agent.paused and not was_paused:\n                    # Nurse just took over - stop AI speaking\n                    session.interrupt()\n                    agent.takeover_transcript_start = len(agent.transcript)\n                    print(\"[Agent] Nurse took over - AI will listen silently\")\n                    \n                elif not agent.paused and was_paused:\n                    # Nurse returning control to AI - generate diagnosis from conversation\n                    print(\"[Agent] Nurse returning control - generating diagnosis from conversation\")\n                    # Check if there was meaningful conversation during takeover\n                    if len(agent.transcript) > agent.takeover_transcript_start:\n                        await send_diagnosis(\"nurse_return\")\n\n            if msg.get(\"type\") == \"nurse_speaking\" and msg.get(\"role\") == \"nurse\":\n                agent.nurse_speaking = msg.get(\"nurse_speaking\", False)\n                print(f\"[Agent] Nurse speaking (auto-silence): {agent.nurse_speaking}\")\n                if agent.nurse_speaking:\n                    session.interrupt()\n\n            if msg.get(\"type\") == \"nurse_speech\" and msg.get(\"role\") == \"nurse\":\n                # Receive nurse speech transcript (for when nurse is talking to patient)\n                nurse_text = msg.get(\"text\", \"\")\n                if nurse_text and agent.paused:\n                    agent.transcript.append(f\"NURSE: {nurse_text}\")\n                    print(f\"[Agent] Nurse: {nurse_text}\")\n\n            if msg.get(\"type\") == \"request_diagnosis\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] Manual diagnosis request from nurse\")\n                await send_diagnosis(\"manual_request\")\n\n            if msg.get(\"type\") == \"request_summary\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] Manual summary request from nurse\")\n                await send_summary(\"manual_request\")\n\n            if msg.get(\"type\") == \"request_reports\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] 🔔 Manual request: summary + diagnosis\")\n                print(f\"[Agent] Current transcript length: {len(agent.transcript)}\")\n                print(f\"[Agent] Transcript: {agent.transcript}\")\n                await asyncio.gather(\n                    send_summary(\"manual_request\"),\n                    send_diagnosis(\"manual_request\"),\n                )\n            \n            # TEST: Force trigger auto-reports (for debugging)\n            if msg.get(\"type\") == \"test_reports\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] 🧪 TEST: Forcing auto-report trigger\")\n                agent.last_report_ts = 0  # Reset cooldown\n                await check_auto_reports()\n\n            if msg.get(\"type\") == \"end_call\" and msg.get(\"role\") == \"nurse\":\n                print(\"[Agent] 🔴🔴🔴 END CALL REQUESTED 🔴🔴🔴\")\n                print(f\"[Agent] 📊 Current transcript length: {len(agent.transcript)}\")\n                print(f\"[Agent] 📊 Transcript content:\")\n                for i, line in enumerate(agent.transcript, 1):\n                    print(f\"[Agent]   {i}. {line}\")\n                \n                # Always generate reports on end_call, even if transcript is short\n                if len(agent.transcript) > 0:\n                    print(\"[Agent] 🔄 Generating final summary and diagnosis from transcript...\")\n                    summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)\n                    diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)\n                    \n                    summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)\n                    \n                    print(f\"[Agent] 📊 Summary generated: {summary is not None}\")\n                    print(f\"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}\")\n                    \n                    if ctx.room.local_participant:\n                        if summary:\n                            payload = json.dumps({\n                                \"type\": \"ai_summary\",\n                                \"summary\": summary,\n                                \"reason\": \"final\",\n                                \"is_partial\": False,\n                            }).encode(\"utf-8\")\n                            print(f\"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes)...\")\n                            await ctx.room.local_participant.publish_data(\n                                payload,\n                                topic=\"lk-chat\",\n                                reliable=True\n                            )\n                            print(\"[Agent] ✅✅✅ Published final ai_summary to room (topic: lk-chat) ✅✅✅\")\n                            print(f\"[Agent] Summary keys: {list(summary.keys()) if isinstance(summary, dict) else 'N/A'}\")\n                        else:\n                            print(\"[Agent] ⚠️ Summary generation returned None - skipping\")\n                        \n                        if final_diagnosis:\n                            payload = json.dumps({\n                                \"type\": \"differential_diagnosis\",\n                                \"diagnosis\": final_diagnosis,\n                                \"is_final\": True\n                            }).encode(\"utf-8\")\n                            print(f\"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes)...\")\n                            await ctx.room.local_participant.publish_data(\n                                payload,\n                                topic=\"lk-chat\",\n                                reliable=True\n                            )\n                            print(\"[Agent] ✅✅✅ Published final differential_diagnosis to room (topic: lk-chat) ✅✅✅\")\n                            dx_list = final_diagnosis.get('differential_diagnosis', [])\n                            print(f\"[Agent] Diagnosis contains {len(dx_list)} conditions\")\n                        else:\n                            print(\"[Agent] ⚠️ Diagnosis generation returned None - skipping\")\n                    else:\n                        print(\"[Agent] ⚠️ No local participant - cannot publish reports\")\n                else:\n                    print(\"[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate summary/diagnosis\")\n                    print(\"[Agent] ⚠️ No conversation was captured during the call\")\n                    print(\"[Agent] ⚠️ This usually means:\")\n                    print(\"[Agent]   1. Patient didn't speak, OR\")\n                    print(\"[Agent]   2. Speech wasn't detected/transcribed, OR\")\n                    print(\"[Agent]   3. Audio wasn't reaching the agent\")\n                        \n        except Exception as e:\n            print(f\"[Agent] Data message error: {e}\")\n\n    @ctx.room.on(\"data_received\")\n    def handle_data(data: rtc.DataPacket):\n        \"\"\"Sync callback that spawns an async task.\"\"\"\n        asyncio.create_task(process_data(data))\n\n    # Use OpenAI Realtime API for speech-to-speech\n    # Reference: https://platform.openai.com/docs/guides/realtime\n    # Instructions are set on the Agent class, not on RealtimeModel\n    if not OPENAI_API_KEY:\n        print(\"[Agent] ERROR: OPENAI_API_KEY not set. Cannot create RealtimeModel.\")\n        print(\"[Agent] Please set OPENAI_API_KEY in your .env.local file\")\n        return\n    \n    try:\n        # Create RealtimeModel according to OpenAI Realtime API docs\n        # Model options: \"gpt-4o-realtime-preview\" or \"gpt-4o-realtime\" (when available)\n        # Voice options: alloy, echo, fable, onyx, nova, shimmer\n        # Temperature: 0.0-2.0 (default: 1.0)\n        # IMPORTANT: OpenAI Realtime API requires input_audio_transcription for transcription\n        # Unlike regular STT models, Realtime Model needs explicit transcription configuration\n        # Reference: https://platform.openai.com/docs/guides/realtime#input-audio-transcription\n        # The input_audio_transcription parameter should NOT create a separate agent participant\n        # It's just a configuration parameter for the transcription model to use\n        print(\"[Agent] 📝 Creating RealtimeModel with transcription enabled\")\n        print(\"[Agent] 📝 OpenAI Realtime API requires input_audio_transcription parameter for transcription\")\n        \n        realtime_model = None\n        transcription_configured = False\n        \n        # CRITICAL: Do NOT use input_audio_transcription parameter\n        # It causes LiveKit's plugin to create a second agent participant (bug)\n        # According to LiveKit docs, transcription should work automatically with AgentSession\n        # Let's test if transcription works without this parameter\n        print(\"[Agent] ⚠️ NOT using input_audio_transcription parameter\")\n        print(\"[Agent] ⚠️ Reason: It causes LiveKit plugin to create a second agent participant (bug)\")\n        print(\"[Agent] ⚠️ Testing if transcription works automatically with AgentSession\")\n        \n        try:\n            # Use LiveKit's OpenAI plugin for RealtimeModel (speech-to-speech)\n            # But we'll use direct OpenAI Whisper API for transcription (not LiveKit plugin)\n            realtime_model = livekit_openai.realtime.RealtimeModel(\n                model=\"gpt-4o-realtime-preview\",\n                voice=\"shimmer\",\n                temperature=0.7\n            )\n            transcription_configured = False\n            print(\"[Agent] ✓ OpenAI RealtimeModel created WITHOUT input_audio_transcription\")\n            print(\"[Agent]   Using direct OpenAI Whisper API for transcription (not LiveKit plugin)\")\n        except Exception as e2:\n            print(f\"[Agent] ✗ ERROR creating RealtimeModel: {e2}\")\n            raise\n        \n        if not realtime_model:\n            raise Exception(\"Failed to create RealtimeModel\")\n        \n        print(\"[Agent] ✓ OpenAI RealtimeModel created successfully\")\n        \n        if not realtime_model:\n            raise Exception(\"Failed to create RealtimeModel with any configuration\")\n        \n        print(f\"[Agent]   Main Model: gpt-4o-realtime-preview (for conversation)\")\n        print(f\"[Agent]   Voice: shimmer\")\n        print(f\"[Agent]   Temperature: 0.7\")\n        print(f\"[Agent]   Transcription: ✅ Using direct OpenAI Whisper API (not LiveKit plugin)\")\n        print(f\"[Agent]   ⚠️ This avoids the double agent participant bug\")\n        print(f\"[Agent]   Agent instructions: {len(agent.instructions)} chars\")\n    except TypeError as e:\n        # If parameters are not supported, try with minimal config\n        print(f\"[Agent] WARNING: Some parameters not supported, trying minimal config: {e}\")\n        try:\n            # Create with minimal config - transcription is enabled by default in AgentSession\n            realtime_model = livekit_openai.realtime.RealtimeModel(\n                model=\"gpt-4o-realtime-preview\"\n            )\n            print(\"[Agent] ✓ OpenAI RealtimeModel created with minimal config\")\n            print(\"[Agent] 📝 Transcription is enabled by default in AgentSession (per LiveKit docs)\")\n        except Exception as e2:\n            print(f\"[Agent] ✗ ERROR creating RealtimeModel: {e2}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            return\n    except Exception as e:\n        print(f\"[Agent] ✗ ERROR creating RealtimeModel: {e}\")\n        print(\"[Agent] Check your OPENAI_API_KEY and ensure it's valid\")\n        print(\"[Agent] Verify you have access to gpt-4o-realtime-preview model\")\n        import traceback\n        print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n        return\n\n    # Configure VAD (Voice Activity Detection)\n    # Note: OpenAI Realtime API uses semantic VAD internally, but we use Silero VAD\n    # for initial detection before audio reaches OpenAI. This provides faster response.\n    # Reference: https://platform.openai.com/docs/guides/realtime#turn-detection\n    vad = silero.VAD.load(\n        min_speech_duration=0.15,  # Minimum 150ms of speech to trigger (more sensitive)\n        min_silence_duration=0.3,  # Wait 300ms of silence before considering speech ended (faster response)\n        activation_threshold=0.4,  # Lower threshold = more sensitive to speech (more sensitive)\n    )\n    print(\"[Agent] ✓ VAD configured with sensitive settings for better speech detection\")\n    print(\"[Agent]   Using Silero VAD for initial detection (OpenAI handles semantic VAD)\")\n    \n    session = AgentSession(\n        llm=realtime_model,\n        vad=vad,\n    )\n    \n    print(\"[Agent] 📋 AgentSession created with:\")\n    print(f\"[Agent]   - LLM: OpenAI RealtimeModel (gpt-4o-realtime-preview)\")\n    print(f\"[Agent]   - VAD: Silero (min_speech=0.15s, min_silence=0.3s, threshold=0.4)\")\n    print(\"[Agent] 📋 Session event handlers will be registered next...\")\n\n    # Helper function to send transcript to nurse in real-time\n    async def send_transcript_to_nurse(speaker: str, text: str):\n        \"\"\"Send transcript message to nurse via data channel.\"\"\"\n        if not ctx.room.local_participant:\n            return\n        \n        try:\n            payload = json.dumps({\n                \"type\": \"transcript\",\n                \"speaker\": speaker,\n                \"text\": text,\n                \"timestamp\": time.time()\n            }).encode(\"utf-8\")\n            \n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=True,\n                topic=\"lk-chat\"\n            )\n            print(f\"[Agent] 📤 Sent transcript to nurse: {speaker}: {text[:50]}...\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error sending transcript: {e}\")\n\n    # OpenAI Whisper transcription function\n    async def transcribe_audio_with_whisper(audio_data: bytes, sample_rate: int = 16000) -> Optional[str]:\n        \"\"\"Transcribe audio using OpenAI Whisper API.\"\"\"\n        if not openai_client:\n            print(\"[Agent] ⚠️ OpenAI client not available for Whisper transcription\")\n            return None\n        \n        try:\n            # Create a WAV file in memory\n            wav_buffer = io.BytesIO()\n            with wave.open(wav_buffer, 'wb') as wav_file:\n                wav_file.setnchannels(1)  # Mono\n                wav_file.setsampwidth(2)  # 16-bit\n                wav_file.setframerate(sample_rate)\n                wav_file.writeframes(audio_data)\n            \n            wav_buffer.seek(0)\n            \n            # Transcribe using Whisper API\n            print(\"[Agent] 🎤 Sending audio to OpenAI Whisper API for transcription...\")\n            transcript = await openai_client.audio.transcriptions.create(\n                model=\"whisper-1\",\n                file=(\"audio.wav\", wav_buffer.read(), \"audio/wav\"),\n                language=\"en\"\n            )\n            \n            text = transcript.text.strip()\n            if text:\n                print(f\"[Agent] ✅ Whisper transcription: '{text}'\")\n                return text\n            else:\n                print(\"[Agent] ⚠️ Whisper returned empty transcription\")\n                return None\n                \n        except Exception as e:\n            print(f\"[Agent] ❌ Error transcribing with Whisper: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            return None\n\n    # Audio buffer for patient speech (real-time transcription)\n    patient_audio_buffer: list[bytes] = []\n    patient_speaking = False\n    last_speech_time = 0.0\n    last_transcription_time = 0.0\n    realtime_transcription_task: Optional[asyncio.Task] = None\n    final_transcription_task: Optional[asyncio.Task] = None\n    accumulated_text = \"\"  # Track accumulated transcription text\n\n    async def send_partial_transcript(text: str):\n        \"\"\"Send partial/streaming transcript to nurse.\"\"\"\n        if not ctx.room.local_participant:\n            return\n        \n        try:\n            payload = json.dumps({\n                \"type\": \"transcript_stream\",\n                \"speaker\": \"Patient\",\n                \"text\": text,\n                \"is_partial\": True,\n                \"timestamp\": time.time()\n            }).encode(\"utf-8\")\n            \n            await ctx.room.local_participant.publish_data(\n                payload,\n                reliable=False,  # Use unreliable for faster streaming updates\n                topic=\"lk-chat\"\n            )\n            print(f\"[Agent] 📤 Sent partial transcript: {text[:50]}...\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error sending partial transcript: {e}\")\n\n    async def process_realtime_transcription():\n        \"\"\"Process audio chunks in real-time while patient is speaking.\"\"\"\n        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, last_transcription_time, accumulated_text\n        \n        transcription_interval = 1.0  # Transcribe every 1 second while speaking\n        \n        while patient_speaking:\n            # Wait for interval or until speech stops\n            await asyncio.sleep(0.5)  # Check every 0.5 seconds\n            \n            # Check if patient is still speaking\n            if not patient_speaking:\n                break\n            \n            # Check if enough time has passed since last transcription\n            time_since_last = time.time() - last_transcription_time\n            if time_since_last < transcription_interval:\n                continue\n            \n            if not patient_audio_buffer:\n                continue\n            \n            # Get audio since last transcription\n            current_buffer = b''.join(patient_audio_buffer)\n            if len(current_buffer) < 8000:  # Less than 0.5 seconds at 16kHz\n                continue\n            \n            # Transcribe current chunk\n            try:\n                text = await transcribe_audio_with_whisper(current_buffer, sample_rate=16000)\n                if text:\n                    print(f\"[Agent] 🎤 Real-time transcription chunk: '{text}'\")\n                    \n                    # Update accumulated text\n                    if accumulated_text:\n                        accumulated_text += \" \" + text\n                    else:\n                        accumulated_text = text\n                    \n                    # Send partial transcript to nurse\n                    await send_partial_transcript(accumulated_text)\n                    \n                    # Clear buffer for next chunk (keep some overlap for context)\n                    # Keep last 0.2 seconds for context\n                    overlap_bytes = int(16000 * 2 * 0.2)  # 0.2 seconds at 16kHz, 16-bit\n                    if len(current_buffer) > overlap_bytes:\n                        patient_audio_buffer = [current_buffer[-overlap_bytes:]]\n                    else:\n                        patient_audio_buffer = [current_buffer]\n                    \n                    last_transcription_time = time.time()\n            except Exception as e:\n                print(f\"[Agent] ⚠️ Error in real-time transcription: {e}\")\n        \n        # Final transcription when speech ends\n        if patient_audio_buffer:\n            final_buffer = b''.join(patient_audio_buffer)\n            if len(final_buffer) >= 1600:  # At least 0.1 seconds\n                try:\n                    final_text = await transcribe_audio_with_whisper(final_buffer, sample_rate=16000)\n                    if final_text:\n                        # Combine with accumulated text\n                        if accumulated_text and not accumulated_text.endswith(final_text):\n                            # Only add if it's new content\n                            if final_text not in accumulated_text:\n                                final_full_text = accumulated_text + \" \" + final_text\n                            else:\n                                final_full_text = accumulated_text\n                        else:\n                            final_full_text = final_text if not accumulated_text else accumulated_text\n                        \n                        print(\"[Agent] 🔊🔊🔊 PATIENT SPEECH COMMITTED (via Whisper) 🔊🔊🔊\")\n                        print(f\"[Agent] 🔊 Final transcribed text: '{final_full_text}'\")\n                        print(\"[Agent] ✅✅✅ TRANSCRIPTION IS WORKING! ✅✅✅\")\n                        \n                        # Unsubscribe from agent audio\n                        asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n                        \n                        # Send final transcript\n                        agent.transcript.append(f\"PATIENT: {final_full_text}\")\n                        asyncio.create_task(send_transcript_to_nurse(\"Patient\", final_full_text))\n                        \n                        if not agent.paused:\n                            asyncio.create_task(check_auto_reports())\n                        \n                        # Reset accumulated text\n                        accumulated_text = \"\"\n                except Exception as e:\n                    print(f\"[Agent] ⚠️ Error in final transcription: {e}\")\n        \n        patient_audio_buffer.clear()\n        accumulated_text = \"\"\n\n    # Track patient speech - USING WHISPER API INSTEAD OF LIVEEKIT PLUGIN\n    # We'll use user_speech_committed as fallback, but primary transcription is via Whisper\n    @session.on(\"user_speech_committed\")\n    def on_user_speech(text: str):\n        # NOTE: This may not fire if LiveKit transcription is disabled\n        # We're primarily using Whisper API for transcription\n        if text and len(text.strip()) > 0:\n            print(\"[Agent] 🔊 LiveKit transcription received (fallback): \" + text[:50])\n            # Still process it, but Whisper is primary\n            agent.transcript.append(f\"PATIENT: {text}\")\n            asyncio.create_task(send_transcript_to_nurse(\"Patient\", text))\n            if not agent.paused:\n                asyncio.create_task(check_auto_reports())\n        else:\n            print(\"[Agent] ⚠️ user_speech_committed fired but text is empty - using Whisper instead\")\n    \n    print(\"[Agent] ✅ Event handler 'user_speech_committed' registered\")\n    print(\"[Agent] ⚠️ IMPORTANT: If patient speaks but you don't see '🔊 PATIENT SPEECH COMMITTED',\")\n    print(\"[Agent]    it means transcription is not working even though audio is reaching the session\")\n    print(\"[Agent]    Check the following:\")\n    print(\"[Agent]    1. Are you seeing '🎵 AUDIO DATA RECEIVED FROM PATIENT'? (audio is reaching)\")\n    print(\"[Agent]    2. Are you seeing '🎤 PATIENT STARTED SPEAKING'? (VAD detected speech)\")\n    print(\"[Agent]    3. Are you seeing '🎤 PATIENT STOPPED SPEAKING'? (speech ended)\")\n    print(\"[Agent]    4. If 1-3 are YES but no '🔊 PATIENT SPEECH COMMITTED', transcription is disabled\")\n    print(\"[Agent]    The LiveKit OpenAI plugin should enable transcription automatically\")\n    \n    # Track when user starts speaking (for debugging)\n    @session.on(\"user_started_speaking\")\n    def on_user_started_speaking():\n        nonlocal patient_speaking, patient_audio_buffer, last_speech_time, last_transcription_time, accumulated_text, realtime_transcription_task\n        print(\"[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING 🎤🎤🎤\")\n        print(\"[Agent] 🎤 Starting real-time transcription...\")\n        patient_speaking = True\n        patient_audio_buffer.clear()  # Clear previous buffer\n        accumulated_text = \"\"  # Reset accumulated text\n        last_speech_time = time.time()\n        last_transcription_time = time.time()\n        \n        # Start real-time transcription task\n        if realtime_transcription_task is None or realtime_transcription_task.done():\n            realtime_transcription_task = asyncio.create_task(process_realtime_transcription())\n    \n    # Track when user stops speaking\n    @session.on(\"user_stopped_speaking\")\n    def on_user_stopped_speaking():\n        nonlocal patient_speaking, last_speech_time\n        print(\"[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING 🎤🎤🎤\")\n        print(\"[Agent] 🎤 Finalizing real-time transcription...\")\n        last_speech_time = time.time()\n        # Real-time transcription task will handle final transcription\n    \n    # Track when audio is received (even before speech is detected)\n    # THIS IS THE FIRST EVENT THAT SHOULD FIRE WHEN PATIENT SPEAKS\n    @session.on(\"user_audio_received\")\n    def on_user_audio_received():\n        print(\"[Agent] 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT 🎵🎵🎵\")\n        print(\"[Agent] 🎵 This confirms audio is reaching the session!\")\n        print(\"[Agent] 🎵 VAD is processing audio to detect speech...\")\n        print(\"[Agent] 🎵 Audio will be transcribed using OpenAI Whisper API...\")\n        \n        # DEBUG: Check if transcription is configured\n        try:\n            if hasattr(session, 'llm'):\n                llm = session.llm\n                print(f\"[Agent] 🔍 DEBUG: Session LLM type: {type(llm)}\")\n                print(f\"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}\")\n                \n                # Check for transcription config\n                if hasattr(llm, 'input_audio_transcription'):\n                    print(f\"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}\")\n                elif hasattr(llm, 'inputAudioTranscription'):\n                    print(f\"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}\")\n                elif hasattr(llm, '_config'):\n                    config = getattr(llm, '_config', {})\n                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')\n                    if trans_config:\n                        print(f\"[Agent] ✅ Found transcription in _config: {trans_config}\")\n                    else:\n                        print(\"[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!\")\n                        print(f\"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}\")\n                else:\n                    print(\"[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!\")\n                    print(\"[Agent] ⚠️ This may mean transcription is not enabled!\")\n            else:\n                print(\"[Agent] ⚠️ Session has no LLM attribute!\")\n        except Exception as e:\n            print(f\"[Agent] ⚠️ Could not check transcription config: {e}\")\n        \n        if agent.paused:\n            print(\"[Agent] ⚠️ Agent is paused - ignoring audio\")\n        else:\n            print(\"[Agent] ✓ Agent is active - will process audio and detect speech\")\n            print(\"[Agent] ✓ Transcription should appear via user_speech_committed event\")\n            print(\"[Agent] ⚠️ If you don't see '🔊 PATIENT SPEECH COMMITTED' after this, transcription is not working\")\n    \n    print(\"[Agent] ✅ Event handler 'user_audio_received' registered\")\n    print(\"[Agent] ⚠️ If patient speaks but you don't see '🎵 AUDIO DATA RECEIVED',\")\n    print(\"[Agent]    it means RoomInputOptions isn't working or patient audio isn't reaching session\")\n\n    # Track AI speech\n    @session.on(\"agent_speech_committed\")\n    def on_agent_speech(text: str):\n        agent.transcript.append(f\"AI: {text}\")\n        \n        # Send AI transcript to nurse in real-time\n        asyncio.create_task(send_transcript_to_nurse(\"AI\", text))\n        \n        print(f\"[Agent] ✅✅✅ AI SPEECH COMMITTED: '{text}' ✅✅✅\")\n        print(f\"[Agent] 🔊 This response should be audible to the patient\")\n        print(\"[Agent] 🔍🔍🔍 POST-SPEECH-COMMITTED AUDIO TRACK AUDIT 🔍🔍🔍\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio after speaking to prevent echo\n        # This prevents echo during and after conversation\n        # Unsubscribe multiple times to catch any late subscriptions\n        for _ in range(3):\n            asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n        \n        if not agent.paused:\n            # After AI responds, we might now have enough Q&A to send nurse reports\n            asyncio.create_task(check_auto_reports())\n    \n    # Track streaming transcription from OpenAI Realtime API\n    # OpenAI Realtime API provides streaming transcription events\n    # We'll also listen for any streaming text events if available\n    try:\n        # Check if the session has streaming transcription events\n        # The OpenAI Realtime plugin may expose additional events for streaming\n        @session.on(\"user_speech_started\")\n        def on_user_speech_started():\n            \"\"\"Called when user starts speaking - prepare for streaming transcription.\"\"\"\n            print(\"[Agent] 🎤 User speech started - preparing for transcription...\")\n        \n        # If OpenAI Realtime API provides streaming transcript deltas, we can capture them here\n        # Note: The exact event names depend on the LiveKit OpenAI plugin implementation\n        # For now, we rely on user_speech_committed which gives us the full transcription\n        # but we send it immediately to the nurse for real-time display\n    except AttributeError:\n        # Some events may not be available in all plugin versions\n        print(\"[Agent] Note: Some streaming events may not be available in this plugin version\")\n    \n    # Track when AI starts speaking\n    @session.on(\"agent_started_speaking\")\n    def on_agent_started_speaking():\n        print(\"[Agent] 🗣️🗣️🗣️ AI STARTED SPEAKING 🗣️🗣️🗣️\")\n        print(\"[Agent] 🔍🔍🔍 PRE-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍\")\n        # CRITICAL: Immediately unsubscribe from own audio when agent starts speaking\n        # This prevents echo during conversation - unsubscribe multiple times to catch late subscriptions\n        for _ in range(3):\n            asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n        if agent.paused or agent.nurse_speaking:\n            print(f\"[Agent] ⚠️ AI silenced (paused={agent.paused}, nurse_speaking={agent.nurse_speaking})\")\n            session.interrupt()\n    \n    # Track when AI stops speaking\n    @session.on(\"agent_stopped_speaking\")\n    def on_agent_stopped_speaking():\n        print(\"[Agent] 🗣️🗣️🗣️ AI STOPPED SPEAKING 🗣️🗣️🗣️\")\n        print(\"[Agent] 🔍🔍🔍 POST-SPEAKING AUDIO TRACK AUDIT 🔍🔍🔍\")\n        # CRITICAL: Also unsubscribe after speaking stops to catch any late subscriptions\n        # Unsubscribe multiple times to be extra aggressive\n        for _ in range(3):\n            asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n    \n    # Track any errors in the session\n    @session.on(\"error\")\n    def on_session_error(error: Exception):\n        error_str = str(error)\n        print(f\"[Agent] ✗ Session error: {error}\")\n        \n        # Check if it's a recoverable OpenAI API error\n        if \"realtime_model_error\" in error_str.lower() or \"openai\" in error_str.lower():\n            if \"recoverable\" in error_str.lower() and \"true\" in error_str.lower():\n                print(\"[Agent] ⚠️ OpenAI Realtime API error is recoverable - session should retry automatically\")\n                print(\"[Agent] Common causes:\")\n                print(\"[Agent]   1. Temporary OpenAI API server issues\")\n                print(\"[Agent]   2. Rate limiting\")\n                print(\"[Agent]   3. Network connectivity issues\")\n                print(\"[Agent] The session should automatically retry...\")\n            elif \"server_error\" in error_str.lower():\n                print(\"[Agent] ⚠️ OpenAI Realtime API server error\")\n                print(\"[Agent] This is usually temporary - the session will retry\")\n                print(\"[Agent] If this persists, check:\")\n                print(\"[Agent]   1. OpenAI API status: https://status.openai.com\")\n                print(\"[Agent]   2. Your API key is valid and has quota\")\n                print(\"[Agent]   3. Network connectivity\")\n            else:\n                print(\"[Agent] ⚠️ OpenAI Realtime API error - check your API key and quota\")\n                print(\"[Agent] Verify OPENAI_API_KEY is set correctly in .env.local\")\n        \n        import traceback\n        try:\n            tb = traceback.format_exc()\n            if tb and tb != \"NoneType: None\":\n                print(f\"[Agent] Traceback: {tb}\")\n        except:\n            pass\n\n    # Track if nurse has connected\n    nurse_connected = asyncio.Event()\n    \n    # Periodic check task (declared early for cleanup access)\n    periodic_check_task = None\n    double_agent_check_task = None\n    \n    # Track when the problematic second agent is created\n    second_agent_created_time = None\n    \n    # Monitor connection state for persistence\n    @ctx.room.on(\"connection_state_changed\")\n    def on_connection_state_changed(state):\n        print(f\"[Agent] 🔌 Connection state changed: {state}\")\n        # Fix: Use correct enum value - check what values are available\n        try:\n            if hasattr(rtc.ConnectionState, 'DISCONNECTED'):\n                if state == rtc.ConnectionState.DISCONNECTED:\n                    print(\"[Agent] ⚠️ Connection lost - agent will attempt to maintain session\")\n            elif str(state) == \"DISCONNECTED\" or state.value == 0:  # Fallback check\n                print(\"[Agent] ⚠️ Connection lost - agent will attempt to maintain session\")\n        except Exception as e:\n            print(f\"[Agent] Note: Could not check connection state: {e}\")\n        \n        try:\n            if hasattr(rtc.ConnectionState, 'CONNECTED'):\n                if state == rtc.ConnectionState.CONNECTED:\n                    print(\"[Agent] ✅ Connection established/restored\")\n            elif str(state) == \"CONNECTED\" or (hasattr(state, 'value') and state.value == 1):\n                print(\"[Agent] ✅ Connection established/restored\")\n        except Exception:\n            pass\n    \n    # CRITICAL: Check for double agents when new participants connect\n    @ctx.room.on(\"participant_connected\")\n    def on_participant_connected_check_agent(participant):\n        \"\"\"Check if a newly connected participant is another agent.\"\"\"\n        nonlocal second_agent_created_time\n        \n        if not participant or not participant.identity:\n            return\n        \n        local_participant = getattr(ctx.room, \"local_participant\", None)\n        my_identity = local_participant.identity if local_participant else None\n        \n        # Skip if it's our own identity\n        if my_identity and participant.identity == my_identity:\n            return\n        \n        # Check if it's an agent (but not a transcription-only service)\n        identity_lower = participant.identity.lower()\n        if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n            # Check if it has audio tracks - if it has 0 tracks, it might be a transcription service\n            audio_tracks = {\n                k: v for k, v in participant.track_publications.items() \n                if v.kind == rtc.TrackKind.KIND_AUDIO\n            }\n            if len(audio_tracks) > 0:\n                # This is a speaking agent with audio tracks - EXIT!\n                print(f\"[Agent] ❌❌❌ DOUBLE AGENT DETECTED! ❌❌❌\")\n                print(f\"[Agent] Another speaking agent joined: {participant.identity}\")\n                print(f\"[Agent] Agent has {len(audio_tracks)} audio track(s) - this will cause double voice!\")\n                print(f\"[Agent] My identity: {my_identity}\")\n                print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n                # Gracefully exit by raising SystemExit (allows cleanup)\n                raise SystemExit(\"Double agent detected - exiting to prevent double voice\")\n            else:\n                # Agent with 0 audio tracks - this is the problematic second agent\n                second_agent_created_time = time.time()\n                print(f\"[Agent] ⚠️⚠️⚠️ PROBLEM: Agent participant with 0 audio tracks detected! ⚠️⚠️⚠️\")\n                print(f\"[Agent] ⚠️ Identity: {participant.identity}\")\n                print(f\"[Agent] ⚠️ My identity: {my_identity}\")\n                print(f\"[Agent] ⚠️ This should NOT exist - input_audio_transcription should NOT create a separate agent\")\n                print(f\"[Agent] ⚠️ This is likely a bug in LiveKit's OpenAI plugin\")\n                print(f\"[Agent] ⚠️ All tracks: {list(participant.track_publications.keys())}\")\n                print(f\"[Agent] ⚠️ Metadata: {getattr(participant, 'metadata', 'N/A')}\")\n                print(f\"[Agent] ⚠️ Timestamp: {second_agent_created_time}\")\n                print(f\"[Agent] ⚠️ Monitoring... will exit if transcription doesn't work after 1 minute\")\n    \n    # Periodic double agent check (runs every 5 seconds)\n    async def periodic_double_agent_check():\n        \"\"\"Periodically check for double agents.\"\"\"\n        check_count = 0\n        while True:\n            try:\n                await asyncio.sleep(5)  # Check every 5 seconds\n                check_count += 1\n                \n                local_participant = getattr(ctx.room, \"local_participant\", None)\n                my_identity = local_participant.identity if local_participant else None\n                \n                if not my_identity:\n                    continue\n                \n                # Count all agent participants\n                other_agents = []\n                for participant in ctx.room.remote_participants.values():\n                    if not participant or not participant.identity:\n                        continue\n                    \n                    # Skip if it's our own identity\n                    if participant.identity == my_identity:\n                        continue\n                    \n                    # Check if it's an agent\n                    identity_lower = participant.identity.lower()\n                    if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n                        audio_tracks = {\n                            k: v for k, v in participant.track_publications.items() \n                            if v.kind == rtc.TrackKind.KIND_AUDIO\n                        }\n                        other_agents.append((participant.identity, len(audio_tracks)))\n                \n                # If we find ANY other agent, it's a problem\n                # Even agents with 0 tracks shouldn't exist - they might be transcription services\n                # that are incorrectly being created as separate participants\n                if len(other_agents) > 0:\n                    if check_count % 6 == 0:  # Log every 30 seconds (6 * 5s)\n                        print(f\"[Agent] ⚠️ PERIODIC CHECK #{check_count}: Found {len(other_agents)} other agent(s): {other_agents}\")\n                    \n                    # If any agent has audio tracks, EXIT immediately\n                    for agent_identity, audio_count in other_agents:\n                        if audio_count > 0:\n                            print(f\"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT DETECTED! ❌❌❌\")\n                            print(f\"[Agent] Found speaking agent: {agent_identity} with {audio_count} audio track(s)\")\n                            print(f\"[Agent] My identity: {my_identity}\")\n                            print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n                            import sys\n                            sys.exit(0)\n                    \n                    # If we have agents with 0 tracks AND transcription isn't working, exit\n                    # This suggests the transcription service is being created incorrectly\n                    # Check if 1 minute has passed since second agent was created or since startup\n                    if len(other_agents) > 0:\n                        # Calculate time - use check_count as fallback if timestamp not available\n                        time_elapsed = check_count * 5  # 5 seconds per check\n                        if second_agent_created_time:\n                            time_elapsed = time.time() - second_agent_created_time\n                        \n                        if time_elapsed > 60:  # After 1 minute\n                            if len(agent.transcript) == 0:\n                                print(f\"[Agent] ❌❌❌ PERIODIC CHECK: DOUBLE AGENT + NO TRANSCRIPTION! ❌❌❌\")\n                                print(f\"[Agent] Found {len(other_agents)} agent(s) with 0 audio tracks: {other_agents}\")\n                                print(f\"[Agent] Transcription is NOT working (0 messages in transcript after {time_elapsed:.1f}s)\")\n                                print(f\"[Agent] This suggests transcription service is incorrectly created as separate agent\")\n                                print(f\"[Agent] My identity: {my_identity}\")\n                                print(\"[Agent] Exiting to prevent issues.\")\n                                # Gracefully exit by cancelling the main task\n                                # This allows cleanup to run properly\n                                raise SystemExit(\"Double agent detected - transcription not working\")\n            except asyncio.CancelledError:\n                print(\"[Agent] Periodic double agent check cancelled\")\n                break\n            except Exception as e:\n                print(f\"[Agent] Error in periodic double agent check: {e}\")\n                import traceback\n                print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n    \n    # Start periodic double agent check\n    double_agent_check_task = asyncio.create_task(periodic_double_agent_check())\n    print(\"[Agent] ✓ Started periodic double agent check (every 5 seconds)\")\n    \n    # Also check immediately for any existing agents\n    print(\"[Agent] 🔍 Checking for existing agents on startup...\")\n    local_participant = getattr(ctx.room, \"local_participant\", None)\n    my_identity = local_participant.identity if local_participant else None\n    other_agents_found = []\n    if my_identity:\n        for participant in ctx.room.remote_participants.values():\n            if not participant or not participant.identity:\n                continue\n            if participant.identity == my_identity:\n                continue\n            identity_lower = participant.identity.lower()\n            if \"agent\" in identity_lower and \"transcribe\" not in identity_lower:\n                audio_tracks = {\n                    k: v for k, v in participant.track_publications.items() \n                    if v.kind == rtc.TrackKind.KIND_AUDIO\n                }\n                other_agents_found.append((participant.identity, len(audio_tracks)))\n                if len(audio_tracks) > 0:\n                    print(f\"[Agent] ❌❌❌ STARTUP CHECK: DOUBLE AGENT FOUND! ❌❌❌\")\n                    print(f\"[Agent] Found speaking agent: {participant.identity} with {len(audio_tracks)} audio track(s)\")\n                    print(\"[Agent] Exiting to prevent double agent/voice issue.\")\n                    import sys\n                    sys.exit(0)\n        \n        if len(other_agents_found) > 0:\n            print(f\"[Agent] ⚠️⚠️⚠️ STARTUP WARNING: Found {len(other_agents_found)} agent(s) with 0 audio tracks: {other_agents_found}\")\n            print(f\"[Agent] ⚠️ These might be transcription services incorrectly created as separate participants\")\n            print(f\"[Agent] ⚠️ If transcription doesn't work, this is likely the cause\")\n            print(f\"[Agent] ⚠️ Monitoring... will exit if transcription doesn't start working after 1 minute\")\n    \n    # Disconnect agent when nurse leaves (but wait to allow reconnection)\n    @ctx.room.on(\"participant_disconnected\")\n    def on_participant_disconnected(participant):\n        if participant.identity and participant.identity.startswith(\"nurse\"):\n            print(f\"[Agent] Nurse disconnected: {participant.identity}\")\n            print(\"[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...\")\n            # Wait before disconnecting to allow for reconnection\n            asyncio.create_task(handle_nurse_disconnect_with_delay())\n    \n    async def handle_nurse_disconnect_with_delay():\n        \"\"\"Wait before disconnecting to allow for reconnection.\"\"\"\n        print(\"[Agent] ⏳ Waiting 30 seconds to see if nurse reconnects...\")\n        await asyncio.sleep(30)\n        \n        # Check if nurse reconnected\n        nurse_still_gone = True\n        for participant in ctx.room.remote_participants.values():\n            if participant.identity and participant.identity.startswith(\"nurse\"):\n                print(f\"[Agent] ✅ Nurse reconnected: {participant.identity}\")\n                nurse_still_gone = False\n                return\n        \n        if nurse_still_gone:\n            print(\"[Agent] 🔴🔴🔴 NURSE DID NOT RECONNECT - DISCONNECTING 🔴🔴🔴\")\n            await handle_nurse_disconnect()\n    \n    async def handle_nurse_disconnect():\n        \"\"\"Handle nurse disconnection - generate final reports and disconnect.\"\"\"\n        print(\"[Agent] 🔴🔴🔴 NURSE DISCONNECTED 🔴🔴🔴\")\n        print(f\"[Agent] 📊 Current transcript length: {len(agent.transcript)}\")\n        try:\n            # Generate final summary and diagnosis if there's transcript\n            if len(agent.transcript) > 0:\n                print(\"[Agent] 🔄 Generating final summary and diagnosis before disconnect...\")\n                if len(agent.transcript) > 0:\n                    print(f\"[Agent] 📊 Transcript content:\")\n                    for i, line in enumerate(agent.transcript[-10:], 1):  # Show last 10 lines\n                        print(f\"[Agent]   {i}. {line}\")\n                \n                summary_task = build_summary_with_claude(agent.transcript, agent.patient_data)\n                diagnosis_task = generate_differential_diagnosis(agent.transcript, agent.patient_data)\n                \n                summary, final_diagnosis = await asyncio.gather(summary_task, diagnosis_task)\n                \n                print(f\"[Agent] 📊 Summary generated: {summary is not None}\")\n                print(f\"[Agent] 📊 Diagnosis generated: {final_diagnosis is not None}\")\n                \n                if not ctx.room.local_participant:\n                    print(\"[Agent] ⚠️ No local participant - cannot publish\")\n                    return\n                \n                if summary:\n                    payload = json.dumps({\"type\": \"ai_summary\", \"summary\": summary}).encode(\"utf-8\")\n                    print(f\"[Agent] 📤 Publishing final ai_summary ({len(payload)} bytes) to topic 'lk-chat'...\")\n                    try:\n                        await ctx.room.local_participant.publish_data(\n                            payload,\n                            topic=\"lk-chat\",\n                            reliable=True\n                        )\n                        print(\"[Agent] ✅✅✅ SUCCESS: Published final ai_summary (topic: lk-chat) ✅✅✅\")\n                    except Exception as e:\n                        print(f\"[Agent] ❌ ERROR publishing summary: {e}\")\n                else:\n                    print(\"[Agent] ⚠️ Summary generation returned None\")\n                \n                if final_diagnosis:\n                    payload = json.dumps({\n                        \"type\": \"differential_diagnosis\",\n                        \"diagnosis\": final_diagnosis,\n                        \"is_final\": True\n                    }).encode(\"utf-8\")\n                    print(f\"[Agent] 📤 Publishing final differential_diagnosis ({len(payload)} bytes) to topic 'lk-chat'...\")\n                    try:\n                        await ctx.room.local_participant.publish_data(\n                            payload,\n                            topic=\"lk-chat\",\n                            reliable=True\n                        )\n                        print(\"[Agent] ✅✅✅ SUCCESS: Published final differential_diagnosis (topic: lk-chat) ✅✅✅\")\n                    except Exception as e:\n                        print(f\"[Agent] ❌ ERROR publishing diagnosis: {e}\")\n                else:\n                    print(\"[Agent] ⚠️ Diagnosis generation returned None\")\n            else:\n                print(\"[Agent] ⚠️⚠️⚠️ Transcript is EMPTY - cannot generate reports\")\n                print(\"[Agent] ⚠️ No conversation was captured during the call\")\n            \n            # Small delay to ensure messages are sent\n            await asyncio.sleep(1)\n            \n        except Exception as e:\n            print(f\"[Agent] Error during nurse disconnect handling: {e}\")\n        finally:\n            # Cancel periodic check task\n            if periodic_check_task and not periodic_check_task.done():\n                periodic_check_task.cancel()\n                try:\n                    await periodic_check_task\n                except asyncio.CancelledError:\n                    pass\n            # Cancel double agent check task\n            if double_agent_check_task and not double_agent_check_task.done():\n                double_agent_check_task.cancel()\n                try:\n                    await double_agent_check_task\n                except asyncio.CancelledError:\n                    pass\n            # Disconnect the agent from the room\n            print(\"[Agent] Disconnecting from room...\")\n            await ctx.room.disconnect()\n    \n    # Also track when nurse connects\n    @ctx.room.on(\"participant_connected\")\n    def on_nurse_connected(participant):\n        if participant.identity and participant.identity.startswith(\"nurse\"):\n            print(f\"[Agent] Nurse connected: {participant.identity}\")\n            nurse_connected.set()\n\n    # Wait for patient participant to join\n    print(f\"[Agent] Checking for existing participants...\")\n    print(f\"[Agent] Remote participants: {[(p.identity, p.sid) for p in ctx.room.remote_participants.values()]}\")\n    \n    patient_participant = None\n    \n    for p in ctx.room.remote_participants.values():\n        print(f\"[Agent] Checking participant: {p.identity} (starts with 'patient'? {p.identity and p.identity.startswith('patient')})\")\n        if p.identity and p.identity.startswith(\"patient\"):\n            patient_participant = p\n            print(f\"[Agent] ✓ Found patient already in room: {p.identity}\")\n            break\n    \n    if not patient_participant:\n        print(\"[Agent] ⏳ No patient found - waiting for patient to join...\")\n        print(\"[Agent] Patient window should open automatically. If not, check browser console.\")\n        patient_joined = asyncio.Event()\n        \n        def on_participant_connected(participant):\n            nonlocal patient_participant\n            print(f\"[Agent] Participant connected event: {participant.identity}\")\n            if participant.identity and participant.identity.startswith(\"patient\"):\n                patient_participant = participant\n                print(f\"[Agent] ✓ Patient joined: {participant.identity}\")\n                patient_joined.set()\n            else:\n                print(f\"[Agent] Participant '{participant.identity}' is not a patient (doesn't start with 'patient')\")\n        \n        ctx.room.on(\"participant_connected\", on_participant_connected)\n        \n        try:\n            print(\"[Agent] Waiting up to 300 seconds for patient to join...\")\n            await asyncio.wait_for(patient_joined.wait(), timeout=300)\n            print(\"[Agent] ✓ Patient joined successfully!\")\n        except asyncio.CancelledError:\n            # LiveKit will cancel the job when the room/call ends. Exit cleanly to avoid\n            # \"Task was destroyed but it is pending\" warnings.\n            print(\"[Agent] Job cancelled while waiting for patient (call likely ended). Exiting.\")\n            return\n        except asyncio.TimeoutError:\n            print(\"[Agent] ✗ TIMEOUT: Patient did not join within 300 seconds\")\n            print(\"[Agent] Troubleshooting:\")\n            print(\"[Agent]   1. Check if patient window opened automatically\")\n            print(\"[Agent]   2. Check browser console for connection errors\")\n            print(\"[Agent]   3. Verify patient token was generated correctly\")\n            return\n        finally:\n            # Best-effort cleanup of the handler\n            try:\n                ctx.room.off(\"participant_connected\", on_participant_connected)\n            except Exception:\n                pass\n    else:\n        print(f\"[Agent] ✓ Patient already in room: {patient_participant.identity}\")\n\n    # Explicitly subscribe ONLY to patient and nurse audio tracks (NOT agents)\n    async def ensure_patient_audio_subscription():\n        \"\"\"Ensure we're subscribed to patient and nurse audio tracks, but NOT agent tracks.\"\"\"\n        if not patient_participant:\n            return\n        \n        try:\n            # Wait a bit for tracks to be published\n            await asyncio.sleep(1)\n            \n            # Get all track publications\n            all_tracks = patient_participant.track_publications\n            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}\n            \n            print(f\"[Agent] Checking patient audio tracks: {len(audio_tracks)} found\")\n            \n            # Manually subscribe to patient audio tracks (since we're using NO_AUTO_SUBSCRIBE)\n            for track_sid, track_pub in audio_tracks.items():\n                if not track_pub.subscribed:\n                    try:\n                        if hasattr(track_pub, 'set_subscribed'):\n                            result = track_pub.set_subscribed(True)\n                            if result is not None:\n                                try:\n                                    await result\n                                except TypeError:\n                                    pass\n                            print(f\"[Agent] ✓ Manually subscribed to patient audio track {track_sid}\")\n                    except Exception as e:\n                        print(f\"[Agent] ⚠️ Could not subscribe to patient track {track_sid}: {e}\")\n                else:\n                    print(f\"[Agent] ✓ Track {track_sid} is already subscribed\")\n                \n                # Check if track is muted\n                if track_pub.muted:\n                    print(f\"[Agent] ⚠️ WARNING: Patient audio track {track_sid} is MUTED!\")\n                else:\n                    print(f\"[Agent] ✓ Patient audio track {track_sid} is NOT muted\")\n            \n            # Also subscribe to nurse audio tracks (but NOT agents)\n            for remote_participant in ctx.room.remote_participants.values():\n                if not remote_participant or not remote_participant.identity:\n                    continue\n                \n                # Only subscribe to nurse audio, NOT agents\n                if remote_participant.identity.startswith(\"nurse-\"):\n                    nurse_audio_tracks = {\n                        k: v for k, v in remote_participant.track_publications.items() \n                        if v.kind == rtc.TrackKind.KIND_AUDIO\n                    }\n                    for track_sid, track_pub in nurse_audio_tracks.items():\n                        if not track_pub.subscribed:\n                            try:\n                                if hasattr(track_pub, 'set_subscribed'):\n                                    result = track_pub.set_subscribed(True)\n                                    if result is not None:\n                                        try:\n                                            await result\n                                        except TypeError:\n                                            pass\n                                    print(f\"[Agent] ✓ Manually subscribed to nurse audio track {track_sid}\")\n                            except Exception as e:\n                                print(f\"[Agent] ⚠️ Could not subscribe to nurse track {track_sid}: {e}\")\n        except Exception as e:\n            print(f\"[Agent] Error checking/subscribing to audio tracks: {e}\")\n    \n    # Set up listener for when patient publishes tracks\n    async def handle_track_published_async(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):\n        \"\"\"Handle when patient publishes a new track (async handler).\"\"\"\n        if participant.identity != patient_participant.identity:\n            return\n        \n        if publication.kind == rtc.TrackKind.KIND_AUDIO:\n            print(f\"[Agent] 🔊 Patient published audio track: {publication.sid}\")\n            # Note: Tracks are automatically subscribed when using RoomInputOptions\n            # No need to manually subscribe - LiveKit handles this\n            \n            # Check if muted\n            if publication.muted:\n                print(f\"[Agent] ⚠️ WARNING: New patient audio track is MUTED!\")\n            else:\n                print(f\"[Agent] ✓ New patient audio track is NOT muted\")\n                print(f\"[Agent] ✓ Track will be automatically subscribed by RoomInputOptions\")\n    \n    # Register track published handler (sync wrapper for async handler)\n    def on_track_published(publication: rtc.TrackPublication, participant: rtc.RemoteParticipant):\n        \"\"\"Synchronous wrapper for track_published event.\"\"\"\n        # Log ALL track publications for debugging\n        participant_identity = participant.identity if participant else 'None'\n        is_agent = \"agent\" in participant_identity.lower() if participant_identity else False\n        print(f\"[Agent] 🔍🔍🔍 TRACK PUBLISHED EVENT 🔍🔍🔍\")\n        print(f\"[Agent] 🔍 Track SID: {publication.sid}\")\n        print(f\"[Agent] 🔍 Participant: {participant_identity}\")\n        print(f\"[Agent] 🔍 Track kind: {publication.kind}\")\n        print(f\"[Agent] 🔍 Is agent track: {is_agent}\")\n        if is_agent:\n            print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Agent track published - will check for subscriptions!\")\n        asyncio.create_task(handle_track_published_async(publication, participant))\n    \n    ctx.room.on(\"track_published\", on_track_published)\n    print(\"[Agent] ✓ Registered track_published handler for patient audio\")\n    \n    # CRITICAL: Prevent agent from subscribing to its own audio tracks (prevents echo/feedback)\n    async def unsubscribe_from_agent_audio_tracks():\n        \"\"\"Aggressively unsubscribe from ALL agent audio tracks (own and other agents) to prevent echo.\"\"\"\n        if not local_participant:\n            return\n        \n        try:\n            unsubscribed_count = 0\n            total_agent_tracks = 0\n            subscribed_agent_tracks = 0\n            \n            print(f\"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK STARTED 🔍🔍🔍\")\n            print(f\"[Agent] 🔍 Local participant identity: {local_participant.identity}\")\n            print(f\"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}\")\n            \n            # CRITICAL: Unsubscribe from ALL agents' audio tracks (including other agents in the room)\n            # This prevents echo when multiple agents are in the same room\n            for remote_participant in ctx.room.remote_participants.values():\n                if not remote_participant or not remote_participant.identity:\n                    continue\n                \n                # Check if this is ANY agent (own or other agents)\n                remote_identity = remote_participant.identity\n                is_agent = (\n                    remote_identity == local_participant.identity or  # Own audio\n                    remote_identity.lower().startswith(\"agent-\") or   # Other agents\n                    \"agent\" in remote_identity.lower()                # Any agent-like identity\n                )\n                \n                if is_agent:\n                    # Unsubscribe from ALL agent audio tracks\n                    remote_audio_tracks = {\n                        k: v for k, v in remote_participant.track_publications.items() \n                        if v.kind == rtc.TrackKind.KIND_AUDIO\n                    }\n                    total_agent_tracks += len(remote_audio_tracks)\n                    \n                    print(f\"[Agent] 🔍 Found AGENT participant: {remote_identity}\")\n                    print(f\"[Agent] 🔍   - Has {len(remote_audio_tracks)} audio track(s)\")\n                    \n                    for track_sid, track_pub in remote_audio_tracks.items():\n                        # Only RemoteTrackPublication has 'subscribed' attribute\n                        is_subscribed = hasattr(track_pub, 'subscribed') and track_pub.subscribed\n                        if is_subscribed:\n                            subscribed_agent_tracks += 1\n                            print(f\"[Agent] 🔍   - Track {track_sid}: SUBSCRIBED (THIS CAUSES ECHO!)\")\n                        else:\n                            print(f\"[Agent] 🔍   - Track {track_sid}: NOT subscribed (good)\")\n                        \n                        if is_subscribed:\n                            try:\n                                # Check if set_subscribed exists and is callable\n                                if hasattr(track_pub, 'set_subscribed'):\n                                    result = track_pub.set_subscribed(False)\n                                    # If it returns a coroutine, await it; otherwise it's synchronous\n                                    if result is not None:\n                                        try:\n                                            await result\n                                        except TypeError:\n                                            # Not awaitable, that's fine - it's synchronous\n                                            pass\n                                    unsubscribed_count += 1\n                                    if remote_identity == local_participant.identity:\n                                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OWN audio track {track_sid} (prevents echo!)\")\n                                    else:\n                                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Unsubscribed from OTHER AGENT audio track {track_sid} from {remote_identity} (prevents echo!)\")\n                            except Exception as e:\n                                print(f\"[Agent] ❌ Error unsubscribing from {track_sid}: {e}\")\n                else:\n                    # Log non-agent participants for debugging\n                    remote_audio_tracks = {\n                        k: v for k, v in remote_participant.track_publications.items() \n                        if v.kind == rtc.TrackKind.KIND_AUDIO\n                    }\n                    if len(remote_audio_tracks) > 0:\n                        print(f\"[Agent] 🔍 Found NON-AGENT participant: {remote_identity} ({len(remote_audio_tracks)} audio tracks)\")\n            \n            print(f\"[Agent] 🔍🔍🔍 ECHO PREVENTION CHECK COMPLETE 🔍🔍🔍\")\n            print(f\"[Agent] 🔍 Total agent audio tracks found: {total_agent_tracks}\")\n            print(f\"[Agent] 🔍 Subscribed agent tracks (CAUSING ECHO): {subscribed_agent_tracks}\")\n            print(f\"[Agent] 🔍 Unsubscribed tracks: {unsubscribed_count}\")\n            \n            if subscribed_agent_tracks > 0:\n                print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Found {subscribed_agent_tracks} subscribed agent audio track(s) - THIS IS CAUSING ECHO!\")\n            if unsubscribed_count > 0:\n                print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Unsubscribed from {unsubscribed_count} agent audio track(s) - echo was happening!\")\n        except Exception as e:\n            print(f\"[Agent] ❌ Error in echo prevention check: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n    \n    # Alias for backward compatibility\n    unsubscribe_from_own_audio_tracks = unsubscribe_from_agent_audio_tracks\n    \n    async def handle_local_track_published(publication: rtc.TrackPublication):\n        \"\"\"Handle when agent publishes its own audio track - immediately prevent echo.\"\"\"\n        if publication.kind == rtc.TrackKind.KIND_AUDIO and local_participant:\n            try:\n                # LocalTrackPublication doesn't have 'subscribed' attribute\n                # But we should check if this track appears as a remote track that's subscribed\n                print(f\"[Agent] 🔇🔇🔇 Local audio track published {publication.sid} - immediately preventing echo...\")\n                # Immediately unsubscribe from all agent audio (including this new track)\n                await unsubscribe_from_agent_audio_tracks()\n                # Also schedule another check in case subscription happens asynchronously\n                await asyncio.sleep(0.1)\n                await unsubscribe_from_agent_audio_tracks()\n            except Exception as e:\n                print(f\"[Agent] Note: Could not check own audio track: {e}\")\n    \n    def on_local_track_published(publication: rtc.TrackPublication):\n        \"\"\"Synchronous wrapper for local track published event.\"\"\"\n        asyncio.create_task(handle_local_track_published(publication))\n    \n    # Use room's local_track_published event instead of local_participant.on()\n    ctx.room.on(\"local_track_published\", on_local_track_published)\n    print(\"[Agent] ✓ Registered handler to prevent subscribing to own audio tracks\")\n    \n    # Also handle track_subscribed events to catch any auto-subscriptions\n    async def handle_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):\n        \"\"\"Unsubscribe from agent's own audio tracks if they get auto-subscribed.\"\"\"\n        if not local_participant or publication.kind != rtc.TrackKind.KIND_AUDIO:\n            return\n        \n        # Log ALL track subscriptions for debugging\n        participant_identity = None\n        try:\n            if participant and hasattr(participant, 'identity'):\n                participant_identity = participant.identity\n            elif hasattr(publication, 'participant') and publication.participant:\n                participant_identity = publication.participant.identity\n        except Exception:\n            pass\n        \n        print(f\"[Agent] 🔍🔍🔍 TRACK SUBSCRIBED EVENT 🔍🔍🔍\")\n        print(f\"[Agent] 🔍 Track SID: {publication.sid}\")\n        print(f\"[Agent] 🔍 Participant: {participant_identity}\")\n        print(f\"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}\")\n        print(f\"[Agent] 🔍 Track kind: {publication.kind}\")\n        print(f\"[Agent] 🔍 Is subscribed: {hasattr(publication, 'subscribed') and publication.subscribed if hasattr(publication, 'subscribed') else 'N/A'}\")\n        \n        # Check if this is ANY agent's track (own or other agents) - unsubscribe from ALL agents\n        is_agent_track = False\n        try:\n            if participant and hasattr(participant, 'identity'):\n                participant_identity = participant.identity\n                is_agent_track = (\n                    participant_identity == local_participant.identity or  # Own audio\n                    participant_identity.lower().startswith(\"agent-\") or   # Other agents\n                    \"agent\" in participant_identity.lower()                # Any agent-like identity\n                )\n            elif hasattr(publication, 'participant') and publication.participant:\n                participant_identity = publication.participant.identity\n                is_agent_track = (\n                    participant_identity == local_participant.identity or\n                    participant_identity.lower().startswith(\"agent-\") or\n                    \"agent\" in participant_identity.lower()\n                )\n        except Exception as e:\n            print(f\"[Agent] Note: Could not check participant identity: {e}\")\n        \n        if is_agent_track:\n            print(f\"[Agent] ⚠️⚠️⚠️ CRITICAL: AGENT TRACK SUBSCRIBED - THIS WILL CAUSE ECHO! ⚠️⚠️⚠️\")\n            print(f\"[Agent] ⚠️ Track: {publication.sid}, Participant: {participant_identity}\")\n            try:\n                # Always try to unsubscribe when track_subscribed event fires for agent tracks\n                # This event fires when subscription happens, so we must unsubscribe immediately\n                if hasattr(publication, 'set_subscribed'):\n                    result = publication.set_subscribed(False)\n                    # If it returns a coroutine, await it; otherwise it's synchronous\n                    if result is not None:\n                        try:\n                            await result\n                        except TypeError:\n                            # Not awaitable, that's fine - it's synchronous\n                            pass\n                    if participant_identity and participant_identity == local_participant.identity:\n                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OWN audio track {publication.sid} (prevents echo during conversation!)\")\n                    else:\n                        print(f\"[Agent] 🔇🔇🔇 CRITICAL: Auto-unsubscribed from OTHER AGENT audio track {publication.sid} from {participant_identity} (prevents echo!)\")\n                # Also trigger a full check to catch any other subscriptions\n                asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n            except Exception as e:\n                print(f\"[Agent] ⚠️ Error unsubscribing from agent track: {e}\")\n                # Still trigger full check even if individual unsubscribe failed\n                asyncio.create_task(unsubscribe_from_agent_audio_tracks())\n    \n    def on_track_subscribed(track: rtc.Track, publication: rtc.TrackPublication, participant: rtc.Participant):\n        \"\"\"Synchronous wrapper for track_subscribed event.\"\"\"\n        asyncio.create_task(handle_track_subscribed(track, publication, participant))\n        \n        # Capture audio frames from patient for Whisper transcription\n        if (track.kind == rtc.TrackKind.KIND_AUDIO and \n            participant and \n            participant.identity and \n            \"patient\" in participant.identity.lower() and\n            not participant.identity.startswith(\"agent\")):\n            print(f\"[Agent] 🎤 Patient audio track subscribed - setting up Whisper audio capture\")\n            asyncio.create_task(capture_patient_audio_for_whisper(track))\n    \n    ctx.room.on(\"track_subscribed\", on_track_subscribed)\n    \n    # Audio capture function for Whisper - works independently of AgentSession\n    async def capture_patient_audio_for_whisper(track: rtc.AudioTrack):\n        \"\"\"Capture audio frames from patient track and buffer for Whisper transcription.\"\"\"\n        nonlocal patient_audio_buffer, patient_speaking, last_speech_time, accumulated_text, realtime_transcription_task\n        \n        try:\n            audio_stream = rtc.AudioStream(track)\n            print(\"[Agent] ✅ AudioStream created for patient track\")\n            \n            # Track audio levels to detect speech\n            audio_level_threshold = 0.01  # Minimum audio level to consider as speech\n            consecutive_speech_frames = 0\n            consecutive_silence_frames = 0\n            frames_for_speech = 5  # Need 5 frames of speech to trigger\n            frames_for_silence = 10  # Need 10 frames of silence to stop\n            \n            frame_count = 0\n            @audio_stream.on(\"frame_received\")\n            def on_audio_frame(frame: rtc.AudioFrame):\n                nonlocal patient_audio_buffer, patient_speaking, last_speech_time, frame_count\n                nonlocal consecutive_speech_frames, consecutive_silence_frames, accumulated_text, realtime_transcription_task\n                \n                frame_count += 1\n                if frame_count % 100 == 0:  # Log every 100 frames\n                    print(f\"[Agent] 🎵 Audio frames received: {frame_count} (patient_speaking={patient_speaking})\")\n                \n                try:\n                    # Calculate audio level to detect speech\n                    import numpy as np\n                    if hasattr(frame, 'data'):\n                        if isinstance(frame.data, np.ndarray):\n                            # Calculate RMS (root mean square) for audio level\n                            audio_level = np.sqrt(np.mean(frame.data.astype(np.float32) ** 2))\n                            \n                            # Detect speech based on audio level\n                            if audio_level > audio_level_threshold:\n                                consecutive_speech_frames += 1\n                                consecutive_silence_frames = 0\n                                \n                                # Start capturing if we detect speech\n                                if not patient_speaking and consecutive_speech_frames >= frames_for_speech:\n                                    patient_speaking = True\n                                    last_speech_time = time.time()\n                                    patient_audio_buffer.clear()\n                                    accumulated_text = \"\"  # Reset accumulated text\n                                    print(\"[Agent] 🎤🎤🎤 PATIENT STARTED SPEAKING (detected via audio level) 🎤🎤🎤\")\n                                    print(f\"[Agent] 🎤 Audio level: {audio_level:.4f} (threshold: {audio_level_threshold})\")\n                                    # Start real-time transcription task\n                                    if realtime_transcription_task is None or realtime_transcription_task.done():\n                                        realtime_transcription_task = asyncio.create_task(process_realtime_transcription())\n                            else:\n                                consecutive_speech_frames = 0\n                                consecutive_silence_frames += 1\n                                \n                                # Stop capturing if we detect silence\n                                if patient_speaking and consecutive_silence_frames >= frames_for_silence:\n                                    patient_speaking = False\n                                    last_speech_time = time.time()\n                                    print(\"[Agent] 🎤🎤🎤 PATIENT STOPPED SPEAKING (detected via audio level) 🎤🎤🎤\")\n                                    print(f\"[Agent] 🎤 Final audio level: {audio_level:.4f}\")\n                            \n                            # Always capture audio if patient is speaking\n                            if patient_speaking:\n                                # Convert AudioFrame to bytes (PCM 16-bit)\n                                audio_data = frame.data.astype(np.int16).tobytes()\n                                patient_audio_buffer.append(audio_data)\n                                last_speech_time = time.time()\n                        else:\n                            # Fallback for non-numpy data\n                            if patient_speaking:\n                                audio_data = bytes(frame.data)\n                                patient_audio_buffer.append(audio_data)\n                                last_speech_time = time.time()\n                except Exception as e:\n                    print(f\"[Agent] ⚠️ Error processing audio frame: {e}\")\n                    import traceback\n                    print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n            \n            print(\"[Agent] ✅ Audio frame capture set up for Whisper transcription (independent of AgentSession)\")\n            print(\"[Agent] ✅ Will detect speech via audio level analysis\")\n        except Exception as e:\n            print(f\"[Agent] ⚠️ Error setting up audio capture: {e}\")\n            import traceback\n            print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n    print(\"[Agent] ✓ Registered handler to prevent auto-subscribing to own audio tracks\")\n    \n    # Immediately unsubscribe from any existing own audio tracks\n    if local_participant:\n        print(\"[Agent] 🔇🔇🔇 Immediately checking and unsubscribing from own audio tracks...\")\n        await unsubscribe_from_own_audio_tracks()\n\n    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()\n    \n    # Configure room input - listen to patient's audio\n    # RoomInputOptions tells the session which participant's audio to process\n    # Verify RealtimeModel is configured correctly\n    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n    print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n    print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n    print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n    print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n    print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")        \n        room_input_opts = RoomInputOptions(\n            participant_identity=participant_identity,\n        )\n        print(f\"[Agent] RoomInputOptions configured:\")\n        print(f\"[Agent]   - participant_identity: {participant_identity}\")\n        print(f\"[Agent]   - This tells the session to listen to: {participant_identity}\")\n        \n        # Verify patient participant exists and has audio\n        if patient_participant:\n            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                           if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent]   - Patient has {len(audio_tracks)} audio track(s)\")\n            for track_sid, track_pub in audio_tracks.items():\n                print(f\"[Agent]     Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n        \n        print(f\"[Agent] Starting AgentSession with RoomInputOptions...\")\n        print(f\"[Agent] ⚠️ CRITICAL: Verifying patient participant before session start...\")\n        if not patient_participant:\n            print(\"[Agent] ❌❌❌ ERROR: patient_participant is None!\")\n            print(\"[Agent] ❌ Cannot start session without patient participant\")\n            return\n        print(f\"[Agent] ✓ Patient participant exists: {patient_participant.identity}\")\n        \n        # Double-check audio tracks exist right before starting\n        audio_tracks_check = {k: v for k, v in patient_participant.track_publications.items() \n                             if v.kind == rtc.TrackKind.KIND_AUDIO}\n        print(f\"[Agent] ⚠️ Audio tracks check before session.start(): {len(audio_tracks_check)}\")\n        if len(audio_tracks_check) == 0:\n            print(\"[Agent] ⚠️⚠️⚠️ WARNING: No audio tracks found right before session.start()!\")\n            print(\"[Agent] ⚠️ Patient must enable microphone BEFORE session starts\")\n            print(\"[Agent] ⚠️ Session will start but won't receive audio until patient enables mic\")\n        else:\n            for track_sid, track_pub in audio_tracks_check.items():\n                print(f\"[Agent] ✓ Found track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n        \n        # NOTE: We're using OpenAI Whisper API directly for transcription, not LiveKit's plugin\n        # The LiveKit transcription stream handler is disabled to avoid double agent participant bug\n        # The entire transcription handler code has been removed\n        print(\"[Agent] ✅ Using OpenAI Whisper API for transcription (LiveKit plugin disabled)\")\n        \n        # Removed: async_handle_transcription_stream function\n        # Removed: handle_transcription_stream wrapper\n        # Removed: ctx.room.register_text_stream_handler registration\n        \n        # DEBUG: Verify transcription config before starting session\n        print(\"[Agent] 🔍🔍🔍 PRE-START TRANSCRIPTION VERIFICATION 🔍🔍🔍\")\n        try:\n            if hasattr(session, 'llm') and session.llm:\n                llm = session.llm\n                print(f\"[Agent] 🔍 Session LLM type: {type(llm).__name__}\")\n                print(f\"[Agent] 🔍 Session LLM model: {getattr(llm, 'model', 'N/A')}\")\n                \n                # Check for transcription config\n                if hasattr(llm, 'input_audio_transcription'):\n                    print(f\"[Agent] ✅ Found input_audio_transcription: {llm.input_audio_transcription}\")\n                elif hasattr(llm, 'inputAudioTranscription'):\n                    print(f\"[Agent] ✅ Found inputAudioTranscription: {llm.inputAudioTranscription}\")\n                elif hasattr(llm, '_config'):\n                    config = getattr(llm, '_config', {})\n                    trans_config = config.get('input_audio_transcription') or config.get('inputAudioTranscription')\n                    if trans_config:\n                        print(f\"[Agent] ✅ Found transcription in _config: {trans_config}\")\n                    else:\n                        print(\"[Agent] ⚠️⚠️⚠️ WARNING: No transcription config found in LLM _config!\")\n                        print(f\"[Agent] ⚠️ Config keys: {list(config.keys()) if isinstance(config, dict) else 'N/A'}\")\n                else:\n                    print(\"[Agent] ⚠️⚠️⚠️ WARNING: Cannot find transcription config on session.llm!\")\n                    print(\"[Agent] ⚠️ This may mean transcription is not enabled!\")\n            else:\n                print(\"[Agent] ⚠️ Session has no LLM attribute!\")\n        except Exception as e:\n            print(f\"[Agent] ⚠️ Could not verify transcription config: {e}\")\n        print(\"[Agent] 🔍🔍🔍 END PRE-START VERIFICATION 🔍🔍🔍\")\n        \n        await session.start(\n            room=ctx.room,\n            agent=agent,\n            room_input_options=room_input_opts,\n        )\n        print(f\"[Agent] ✓ Session.start() completed\")\n        print(\"[Agent] ✓ Session started successfully\")\n        \n        # CRITICAL: Immediately unsubscribe from own audio tracks after session starts\n        # Session.start() may cause auto-subscription to own audio, causing echo\n        print(\"[Agent] 🔇🔇🔇 Immediately unsubscribing from own audio tracks after session.start()...\")\n        print(\"[Agent] 🔍🔍🔍 POST-SESSION-START AUDIO TRACK AUDIT 🔍🔍🔍\")\n        await unsubscribe_from_agent_audio_tracks()\n        print(\"[Agent] ✓✓✓ Post-session-start anti-echo check completed\")\n        \n        # CRITICAL FIX: Manually trigger audio capture for already-subscribed patient tracks\n        # The track_subscribed event won't fire for tracks that were already subscribed before the handler was registered\n        print(\"[Agent] 🎤🎤🎤 MANUALLY SETTING UP AUDIO CAPTURE FOR EXISTING PATIENT TRACKS 🎤🎤🎤\")\n        if patient_participant:\n            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                           if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent] Found {len(audio_tracks)} patient audio track(s)\")\n            for track_sid, track_pub in audio_tracks.items():\n                print(f\"[Agent] 🔍 Checking track {track_sid}: subscribed={track_pub.subscribed}\")\n                if track_pub.subscribed:\n                    # Check if track object is available\n                    if hasattr(track_pub, 'track') and track_pub.track:\n                        print(f\"[Agent] ✅ Track {track_sid} has track object - setting up Whisper audio capture\")\n                        asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n                    else:\n                        print(f\"[Agent] ⚠️ Track {track_sid} is subscribed but track object not available yet\")\n                        print(f\"[Agent] ⚠️ Waiting for track object...\")\n                        # Wait a bit for track object to become available\n                        await asyncio.sleep(1)\n                        if hasattr(track_pub, 'track') and track_pub.track:\n                            print(f\"[Agent] ✅ Track {track_sid} track object now available - setting up capture\")\n                            asyncio.create_task(capture_patient_audio_for_whisper(track_pub.track))\n                        else:\n                            print(f\"[Agent] ❌ Track {track_sid} track object still not available\")\n                else:\n                    print(f\"[Agent] ⚠️ Track {track_sid} is not subscribed yet\")\n        else:\n            print(\"[Agent] ⚠️ No patient participant found\")\n        print(\"[Agent] 🎤🎤🎤 AUDIO CAPTURE SETUP COMPLETE 🎤🎤🎤\")\n        \n        # Verify session is actually listening\n        print(f\"[Agent] ⚠️ Post-start verification:\")\n        room_input_identity = getattr(room_input_opts, 'participant_identity', None)\n        patient_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent]   - RoomInputOptions participant_identity: {room_input_identity}\")\n        print(f\"[Agent]   - Patient participant identity: {patient_identity}\")\n        if room_input_identity == patient_identity:\n            print(f\"[Agent]   ✅ MATCH - RoomInputOptions correctly configured!\")\n        else:\n            print(f\"[Agent]   ❌❌❌ MISMATCH - This will prevent transcription!\")\n            print(f\"[Agent]   ❌ RoomInputOptions is listening to: {room_input_identity}\")\n            print(f\"[Agent]   ❌ But patient is: {patient_identity}\")\n        \n        # Check if session has access to room audio\n        print(f\"[Agent] ⚠️ Session audio input verification:\")\n        print(f\"[Agent]   - Session room: {session.room.name if hasattr(session, 'room') and session.room else 'Not set'}\")\n        print(f\"[Agent]   - Session agent: {session.agent.__class__.__name__ if hasattr(session, 'agent') and session.agent else 'Not set'}\")\n        print(f\"[Agent]   - Session room_input_options: {session.room_input_options if hasattr(session, 'room_input_options') else 'Not set'}\")\n        print(\"[Agent] \" + \"=\"*60)\n        print(\"[Agent] 📊 DIAGNOSTIC SUMMARY:\")\n        print(f\"[Agent]   ✓ Patient participant: {participant_identity}\")\n        print(f\"[Agent]   ✓ RoomInputOptions: listening to {participant_identity}\")\n        if patient_participant:\n            audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                           if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent]   ✓ Patient audio tracks: {len(audio_tracks)}\")\n            for track_sid, track_pub in audio_tracks.items():\n                print(f\"[Agent]     - {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n        print(\"[Agent] \" + \"=\"*60)\n        print(\"[Agent] 🔊 PATIENT INSTRUCTIONS:\")\n        print(\"[Agent]   1. Make sure microphone is enabled (not muted)\")\n        print(\"[Agent]   2. Speak clearly into microphone\")\n        print(\"[Agent]   3. Wait for AI to respond\")\n        print(\"[Agent] 🔊 EXPECTED LOGS WHEN PATIENT SPEAKS:\")\n        print(\"[Agent]   → 🎵🎵🎵 AUDIO DATA RECEIVED FROM PATIENT\")\n        print(\"[Agent]   → 🎤🎤🎤 PATIENT STARTED SPEAKING\")\n        print(\"[Agent]   → 🎤🎤🎤 PATIENT STOPPED SPEAKING\")\n        print(\"[Agent]   → 🔊 Patient speech detected: '...'\")\n        print(\"[Agent] \" + \"=\"*60)\n        \n        # Check audio subscription again after session starts\n        await asyncio.sleep(2)\n        await ensure_patient_audio_subscription()\n        \n        # Log current state\n        print(f\"[Agent] 📊 Current transcript: {len(agent.transcript)} messages\")\n        if len(agent.transcript) == 0:\n            print(\"[Agent] ⚠️ Transcript is empty - waiting for patient to speak...\")\n            print(\"[Agent] ⚠️ Summary/diagnosis will only generate after conversation starts\")\n        \n        # CRITICAL: Start continuous echo prevention task\n        # This continuously monitors and unsubscribes from agent audio tracks to prevent echo\n        async def continuous_echo_prevention():\n            \"\"\"Continuously monitor and unsubscribe from agent audio tracks to prevent echo.\"\"\"\n            while True:\n                try:\n                    await asyncio.sleep(1)  # Check every 1 second\n                    # Continuously unsubscribe from agent audio tracks\n                    await unsubscribe_from_agent_audio_tracks()\n                except asyncio.CancelledError:\n                    print(\"[Agent] Continuous echo prevention task cancelled\")\n                    raise\n                except Exception as e:\n                    print(f\"[Agent] Error in continuous echo prevention: {e}\")\n        \n        # Start continuous echo prevention task\n        echo_prevention_task = asyncio.create_task(continuous_echo_prevention())\n        print(\"[Agent] ✓ Started continuous echo prevention task (checks every 1 second)\")\n        \n        # Start periodic audio diagnostics\n        async def periodic_audio_diagnostics():\n            \"\"\"Periodically check if audio is being received.\"\"\"\n            while True:\n                await asyncio.sleep(10)  # Check every 10 seconds\n                if not patient_participant:\n                    print(\"[Agent] ⚠️ [DIAGNOSTIC] Patient participant is None\")\n                    continue\n                \n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                print(f\"[Agent] ⚠️ [DIAGNOSTIC] Patient has {len(audio_tracks)} audio track(s)\")\n                for track_sid, track_pub in audio_tracks.items():\n                    print(f\"[Agent] ⚠️ [DIAGNOSTIC] Track {track_sid}: muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n                \n                if len(agent.transcript) == 0:\n                    print(\"[Agent] ⚠️ [DIAGNOSTIC] No transcription yet - audio may not be reaching session\")\n                    print(\"[Agent] ⚠️ [DIAGNOSTIC] Expected events when patient speaks:\")\n                    print(\"[Agent]      1. 🎵 AUDIO DATA RECEIVED FROM PATIENT\")\n                    print(\"[Agent]      2. 🎤 PATIENT STARTED SPEAKING\")\n                    print(\"[Agent]      3. 🎤 PATIENT STOPPED SPEAKING\")\n                    print(\"[Agent]      4. 🔊 PATIENT SPEECH COMMITTED\")\n                else:\n                    print(f\"[Agent] ✓ [DIAGNOSTIC] Transcription working! {len(agent.transcript)} messages captured\")\n        \n        # Start diagnostics task\n        asyncio.create_task(periodic_audio_diagnostics())\n        print(\"[Agent] ✓ Started periodic audio diagnostics (every 10s)\")\n    except Exception as e:\n        print(f\"[Agent] ✗ ERROR starting session: {e}\")\n        import traceback\n        print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n        print(\"[Agent] Check your LiveKit and OpenAI configuration\")\n        print(\"[Agent] Common issues:\")\n        print(\"[Agent]   1. OPENAI_API_KEY not set or invalid\")\n        print(\"[Agent]   2. Patient not connected or microphone disabled\")\n        print(\"[Agent]   3. LiveKit connection issues\")\n        return\n\n    # Initial greeting - instructions are already set in agent creation\n    # The agent will greet naturally based on its instructions when patient speaks\n    try:\n        initial_greeting_instruction = build_initial_greeting(patient_data)\n        print(f\"[Agent] 📢 Initial greeting instruction prepared\")\n        print(\"[Agent] ✓ Agent instructions already include greeting guidance\")\n        print(\"[Agent] 🔊 Agent will greet patient when patient speaks\")\n        print(\"[Agent] The agent's instructions include: greet warmly, introduce yourself, ask how they're feeling\")\n    except Exception as e:\n        print(f\"[Agent] ✗ ERROR preparing initial greeting: {e}\")\n        import traceback\n        print(f\"[Agent] Traceback: {traceback.format_exc()}\")\n        # Continue anyway - agent should still respond to speech\n\n    print(\"[Agent] Session running - AI Mode active\")\n    print(\"[Agent] - AI speaks to patient, nurse mic disabled\")\n    print(\"[Agent] - When nurse takes over: AI listens, generates diagnosis\")\n    print(f\"[Agent] Patient participant: {patient_participant.identity if patient_participant else 'None'}\")\n    print(f\"[Agent] Listening for patient speech...\")\n    \n    # CRITICAL: Periodic check to prevent agent from subscribing to its own audio (prevents echo)\n    async def periodic_anti_echo_check():\n        \"\"\"Periodically check and unsubscribe from agent's own audio tracks to prevent echo.\"\"\"\n        check_count = 0\n        try:\n            while True:\n                await asyncio.sleep(0.2)  # Check every 0.2 seconds - extremely aggressive prevention\n                check_count += 1\n                # Every 5 checks (1 second), log a summary\n                if check_count % 5 == 0:\n                    print(f\"[Agent] 🔍 Periodic anti-echo check #{check_count} (every 0.2s)\")\n                await unsubscribe_from_agent_audio_tracks()\n        except Exception as e:\n            print(f\"[Agent] Error in anti-echo check: {e}\")\n    \n    # Start anti-echo check immediately (before session starts)\n    anti_echo_task = asyncio.create_task(periodic_anti_echo_check())\n    print(\"[Agent] ✓✓✓ Started extremely aggressive anti-echo check (every 0.2s)\")\n    \n    # Also add periodic participant audit to detect duplicate agents\n    async def periodic_participant_audit():\n        \"\"\"Periodically audit all participants to detect duplicate agents or subscription issues.\"\"\"\n        try:\n            while True:\n                await asyncio.sleep(5)  # Check every 5 seconds\n                print(f\"[Agent] 🔍🔍🔍 PERIODIC PARTICIPANT AUDIT 🔍🔍🔍\")\n                print(f\"[Agent] 🔍 Local participant: {local_participant.identity if local_participant else 'None'}\")\n                print(f\"[Agent] 🔍 Total remote participants: {len(ctx.room.remote_participants)}\")\n                \n                agent_count = 0\n                for participant in ctx.room.remote_participants.values():\n                    if not participant or not participant.identity:\n                        continue\n                    is_agent = \"agent\" in participant.identity.lower()\n                    if is_agent:\n                        agent_count += 1\n                        audio_tracks = {\n                            k: v for k, v in participant.track_publications.items() \n                            if v.kind == rtc.TrackKind.KIND_AUDIO\n                        }\n                        subscribed_tracks = sum(1 for t in audio_tracks.values() \n                                                if hasattr(t, 'subscribed') and t.subscribed)\n                        print(f\"[Agent] 🔍 AGENT FOUND: {participant.identity}\")\n                        print(f\"[Agent] 🔍   - Audio tracks: {len(audio_tracks)}\")\n                        print(f\"[Agent] 🔍   - Subscribed tracks: {subscribed_tracks} (CAUSES ECHO IF > 0)\")\n                        if subscribed_tracks > 0:\n                            print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Agent {participant.identity} has {subscribed_tracks} subscribed audio track(s) - THIS CAUSES ECHO!\")\n                \n                if agent_count > 1:\n                    print(f\"[Agent] ⚠️⚠️⚠️ WARNING: Found {agent_count} agents in room - this may cause echo!\")\n                print(f\"[Agent] 🔍🔍🔍 END PERIODIC AUDIT 🔍🔍🔍\")\n        except Exception as e:\n            print(f\"[Agent] Error in participant audit: {e}\")\n    \n    # Start participant audit\n    asyncio.create_task(periodic_participant_audit())\n    print(\"[Agent] ✓ Started periodic participant audit (every 5s)\")\n    \n    # Periodic check to ensure patient audio tracks are subscribed\n    async def periodic_audio_check():\n        \"\"\"Periodically check and ensure patient audio tracks are subscribed.\"\"\"\n        try:\n            while True:\n                await asyncio.sleep(5)  # Check every 5 seconds\n                if not patient_participant:\n                    print(\"[Agent] ⚠️ Periodic check: No patient_participant object\")\n                    continue\n                \n                try:\n                    # Check if participant is still connected\n                    if not hasattr(patient_participant, 'track_publications'):\n                        print(\"[Agent] ⚠️ Periodic check: Patient participant has no track_publications attribute\")\n                        continue\n                    \n                    all_tracks = patient_participant.track_publications\n                    audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}\n                    \n                    if len(audio_tracks) == 0:\n                        print(\"[Agent] ⚠️ Periodic check: Patient has no audio tracks\")\n                        print(f\"[Agent]    Patient participant identity: {patient_participant.identity}\")\n                        print(f\"[Agent]    Total tracks: {len(all_tracks)}\")\n                        print(f\"[Agent]    This might mean:\")\n                        print(f\"[Agent]      1. Patient hasn't enabled microphone yet\")\n                        print(f\"[Agent]      2. Patient disconnected\")\n                        print(f\"[Agent]      3. Browser blocked microphone access\")\n                        continue\n                    \n                    # Log track status\n                    for track_sid, track_pub in audio_tracks.items():\n                        print(f\"[Agent] 📊 Periodic check: Track {track_sid}\")\n                        print(f\"[Agent]    muted={track_pub.muted}, subscribed={track_pub.subscribed}\")\n                        if track_pub.muted:\n                            print(f\"[Agent]    ⚠️ Track is MUTED - patient needs to unmute\")\n                        if not track_pub.subscribed:\n                            print(f\"[Agent]    ⚠️ Track is NOT subscribed\")\n                    \n                    for track_sid, track_pub in audio_tracks.items():\n                        if not track_pub.subscribed:\n                            print(f\"[Agent] ⚠️ Periodic check: Track {track_sid} not subscribed\")\n                            print(f\"[Agent]    (Tracks should auto-subscribe via RoomInputOptions)\")\n                        if track_pub.muted:\n                            print(f\"[Agent] ⚠️⚠️⚠️ CRITICAL: Patient audio track {track_sid} is MUTED!\")\n                            print(f\"[Agent] ⚠️ Patient microphone is muted - agent cannot hear patient speech\")\n                            print(f\"[Agent] ⚠️ Patient must unmute their microphone in the patient call window\")\n                            print(f\"[Agent] ⚠️ No conversation transcript will be generated while muted\")\n                            print(f\"[Agent] ⚠️ Auto-reports (summary/diagnosis) will NOT trigger without patient speech\")\n                except Exception as e:\n                    print(f\"[Agent] Error in periodic audio check: {e}\")\n        except asyncio.CancelledError:\n            print(\"[Agent] Periodic audio check cancelled\")\n            raise\n    \n    # Start periodic audio check\n    periodic_check_task = asyncio.create_task(periodic_audio_check())\n    print(\"[Agent] ✓ Started periodic audio subscription check\")\n    \n    # Verify patient has audio track\n    if patient_participant:\n        # Get all track publications and filter for audio\n        try:\n            all_tracks = patient_participant.track_publications\n            audio_tracks = {k: v for k, v in all_tracks.items() if v.kind == rtc.TrackKind.KIND_AUDIO}\n            print(f\"[Agent] Patient has {len(audio_tracks)} audio track(s)\")\n            for track_pub in audio_tracks.values():\n                print(f\"[Agent]   - Track: {track_pub.sid}, muted: {track_pub.muted}, subscribed: {track_pub.subscribed}\")\n            if len(audio_tracks) == 0:\n                print(\"[Agent] ⚠️ WARNING: Patient has no audio tracks! Make sure patient's microphone is enabled.\")\n                print(\"[Agent] Patient should click 'Start Call Audio' button and enable microphone\")\n        except AttributeError as e:\n            print(f\"[Agent] Note: Could not check audio tracks: {e}\")\n            print(\"[Agent] This is okay - tracks will be available when patient speaks\")\n    else:\n        print(\"[Agent] ⚠️ WARNING: No patient participant found!\")\n\n\nif __name__ == \"__main__\":\n    print(\"[Agent] ========================================\")\n    print(\"[Agent] Nurse Portal AI Voice Agent Starting...\")\n    print(\"[Agent] ========================================\")\n    print(f\"[Agent] OPENAI_API_KEY set: {bool(OPENAI_API_KEY)}\")\n    print(f\"[Agent] CLAUDE_API_KEY set: {bool(CLAUDE_API_KEY)}\")\n    print(\"[Agent] Waiting for job assignments from LiveKit...\")\n    print(\"[Agent] ========================================\")\n    agents.cli.run_app(agents.WorkerOptions(entrypoint_fnc=entrypoint))\n",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "I can see the issue now! There's a **try** block starting around line 2096 that is missing its **except/finally** block. Let me search for where this try block starts:"
      },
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
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01CL5iXW4uRnVUTnCW1NUeJ5",
        "content": "Found 6 match(es) in 1 file(s) for \"^    try:$\":\n\nagent/agent.py:\n  Line 59: try:\n  Line 407: try:\n  Line 841: try:\n  Line 1251: try:\n  Line 2085: try:\n  Line 2350: try:\n\nUse read_file with file path and line numbers to see full context.",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "The issue is at line 2085. The problem is that the `try` block was split incorrectly when I added the audio capture setup code. I need to add an `except` block. Let me fix this:"
      },
      {
        "type": "tool_use",
        "id": "toolu_01KjBXFm46G6n9ssFZqGC9Mg",
        "name": "apply_diff",
        "input": {
          "path": "agent/agent.py",
          "search": "    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()",
          "replace": "    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01KjBXFm46G6n9ssFZqGC9Mg",
        "content": "✅ Applied changes to agent/agent.py\nMatch type: exact\nLine 2085: +0 -0",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "Now I need to find where the `room_input_opts` definition is and make sure the try block continues properly:"
      },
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
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_01Gg2dBM4vTo1sXbPvfq5xTV",
        "content": "Found 1 match(es) in 1 file(s) for \"room_input_opts = RoomInputOptions\":\n\nagent/agent.py:\n  Line 2121: room_input_opts = RoomInputOptions(\n\nUse read_file with file path and line numbers to see full context.",
        "is_error": false
      }
    ]
  },
  {
    "role": "assistant",
    "content": [
      {
        "type": "text",
        "text": "I see the issue - the indentation is wrong. The `room_input_opts` and subsequent code should be inside the `try` block. Let me fix this:"
      },
      {
        "type": "tool_use",
        "id": "toolu_015XawJ8Z6fUttpNdLfFgY1d",
        "name": "apply_diff",
        "input": {
          "path": "agent/agent.py",
          "search": "        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()\n    \n    # Configure room input - listen to patient's audio\n    # RoomInputOptions tells the session which participant's audio to process\n    # Verify RealtimeModel is configured correctly\n    # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n    print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n    print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n    print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n    print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n    print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")        \n        room_input_opts = RoomInputOptions(\n            participant_identity=participant_identity,\n        )",
          "replace": "        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()\n        \n        # Configure room input - listen to patient's audio\n        # RoomInputOptions tells the session which participant's audio to process\n        # Verify RealtimeModel is configured correctly\n        # Note: According to LiveKit docs, transcription is enabled by default in AgentSession\n        print(\"[Agent] 🔍🔍🔍 VERIFYING REALTIME MODEL CONFIGURATION 🔍🔍🔍\")\n        print(f\"[Agent] ✅ RealtimeModel created: {realtime_model.model if hasattr(realtime_model, 'model') else 'N/A'}\")\n        print(f\"[Agent] ✅ Transcription: Using OpenAI Whisper API directly (not LiveKit plugin)\")\n        print(f\"[Agent] ✅ This avoids the double agent participant bug\")\n        print(\"[Agent] 🔍🔍🔍 END MODEL VERIFICATION 🔍🔍🔍\")\n        \n        room_input_opts = RoomInputOptions(\n            participant_identity=participant_identity,\n        )"
        }
      }
    ]
  },
  {
    "role": "user",
    "content": [
      {
        "type": "tool_result",
        "tool_use_id": "toolu_015XawJ8Z6fUttpNdLfFgY1d",
        "content": "✅ Applied changes to agent/agent.py\nMatch type: exact\nLine 2109: +1 -0",
        "is_error": false
      }
    ]
  }
]
```

</details>

---
