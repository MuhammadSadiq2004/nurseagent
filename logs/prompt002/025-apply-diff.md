---
preview: true
title: "apply diff"
---

# Step 025: Tool Call - `apply_diff`

## Metadata

| Property | Value |
|----------|-------|
| Type | Tool Request |
| Tool Name | `apply_diff` |
| Timestamp | 2026-01-30T13:55:56.932Z |
| Arguments Count | 3 |

---

## Tool Arguments

```json
{
  "path": "agent/agent.py",
  "search": "    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n    # Ensure we're subscribed to patient audio before starting session\n    await ensure_patient_audio_subscription()",
  "replace": "    try:\n        participant_identity = patient_participant.identity if patient_participant else None\n        print(f\"[Agent] Starting session with patient: {participant_identity}\")\n        print(f\"[Agent] Room has {len(ctx.room.remote_participants)} remote participants\")\n        \n        # CRITICAL: Wait for patient to enable microphone BEFORE starting session\n        # RoomInputOptions works best when tracks already exist\n        print(\"[Agent] ⚠️ Waiting for patient to enable microphone...\")\n        max_wait = 30  # Wait up to 30 seconds\n        wait_start = time.time()\n        while time.time() - wait_start < max_wait:\n            await ensure_patient_audio_subscription()\n            if patient_participant:\n                audio_tracks = {k: v for k, v in patient_participant.track_publications.items() \n                               if v.kind == rtc.TrackKind.KIND_AUDIO}\n                unmuted_tracks = [t for t in audio_tracks.values() if not t.muted]\n                if len(unmuted_tracks) > 0:\n                    print(f\"[Agent] ✓ Found {len(unmuted_tracks)} unmuted audio track(s) - ready to start session\")\n                    break\n            await asyncio.sleep(1)\n        else:\n            print(\"[Agent] ⚠️ WARNING: Patient microphone not enabled after 30s\")\n            print(\"[Agent] ⚠️ Session will start anyway, but may not receive audio until mic is enabled\")\n        \n        # Ensure we're subscribed to patient audio before starting session\n        await ensure_patient_audio_subscription()"
}
```

---

<details>
<summary>Raw Tool Call (from LLM)</summary>

```json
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
```

</details>

---
