"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useRoomContext,
  useParticipants,
  useDataChannel,
  useLocalParticipant,
  useTranscriptions,
} from "@livekit/components-react";
import { Track, ConnectionState, RoomEvent } from "livekit-client";
import type { Participant, Room } from "livekit-client";
import type { SymptomSummary, DifferentialDiagnosis } from "@/store/patientStore";

interface MedicalHistory {
  lastVisit: string;
  medications: string[];
  allergies: string[];
  notes: string;
}

interface LiveKitCallProps {
  patientId: string;
  patientName: string;
  patientAge: number;
  conditions: string[];
  vitals: {
    bp: number;
    sugar: number;
    heartRate: number;
    spo2: number;
  };
  medicalHistory: MedicalHistory;
  onCallEnd: () => void;
  onSummaryReceived: (summary: SymptomSummary) => void;
  onDiagnosisReceived: (diagnosis: DifferentialDiagnosis) => void;
}

// Audio wave animation component
function AudioWaveform({ isActive }: { isActive: boolean }) {
  return (
    <div className="flex items-center justify-center gap-1 h-16">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1 rounded-full bg-white/80 transition-all duration-150 ${
            isActive ? "animate-pulse" : ""
          }`}
          style={{
            height: isActive ? `${20 + Math.random() * 40}px` : "8px",
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${0.4 + Math.random() * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}

// Call timer component
function CallTimer({ startTime }: { startTime: number }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  return (
    <span className="font-mono text-sm text-white/70">
      {mins.toString().padStart(2, "0")}:{secs.toString().padStart(2, "0")}
    </span>
  );
}

// Inner component that uses LiveKit hooks (must be inside LiveKitRoom)
function CallInterface({
  patientName,
  patientId,
  onCallEnd,
  onSummaryReceived,
  onDiagnosisReceived,
}: {
  patientName: string;
  patientId: string;
  onCallEnd: () => void;
  onSummaryReceived: (summary: SymptomSummary) => void;
  onDiagnosisReceived: (diagnosis: DifferentialDiagnosis) => void;
}) {
  const room = useRoomContext();
  const participants = useParticipants();
  const { localParticipant } = useLocalParticipant();
  const [nurseIsSpeaking, setNurseIsSpeaking] = useState(false);
  const [connectionState, setConnectionState] = useState<ConnectionState>(ConnectionState.Connecting);
  const [reconnecting, setReconnecting] = useState(false);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = 10;
  
  // Mode state: 'ai' = AI speaks, nurse mic disabled | 'nurse' = nurse speaks, AI listens
  const [mode, setMode] = useState<'ai' | 'nurse'>('ai');
  const [isMuted, setIsMuted] = useState(true); // Nurse mic OFF by default in AI mode
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const micInitializedRef = useRef(false);
  const patientWindowRef = useRef<Window | null>(null);
  const [showTranscript, setShowTranscript] = useState(true); // Show transcript by default
  const [transcript, setTranscript] = useState<
    { speaker: string; text: string; time: string; isPartial?: boolean }[]
  >([]);
  const [callStartTime] = useState(Date.now());
  const transcriptRef = useRef<HTMLDivElement>(null);
  const [aiIsSpeaking, setAiIsSpeaking] = useState(false);
  const [currentSummary, setCurrentSummary] = useState<SymptomSummary | null>(null);
  const [currentDiagnosis, setCurrentDiagnosis] = useState<DifferentialDiagnosis | null>(null);
  const [showReports, setShowReports] = useState(true); // Show reports panel by default
  const lastTranscriptKeyRef = useRef<string>("");
  const transcriptDebounceRef = useRef<NodeJS.Timeout | null>(null);
  
  // Store callbacks in refs to avoid dependency issues
  const onSummaryReceivedRef = useRef(onSummaryReceived);
  const onDiagnosisReceivedRef = useRef(onDiagnosisReceived);
  
  // Update refs when callbacks change
  useEffect(() => {
    onSummaryReceivedRef.current = onSummaryReceived;
    onDiagnosisReceivedRef.current = onDiagnosisReceived;
  }, [onSummaryReceived, onDiagnosisReceived]);
  
  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (transcriptDebounceRef.current) {
        clearTimeout(transcriptDebounceRef.current);
      }
    };
  }, []);
  const lastTranscriptUpdateRef = useRef<string>("");
  const transcriptUpdateTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Use LiveKit's transcription hook to capture real-time transcriptions
  const transcriptions = useTranscriptions();
  
  // Track which transcriptions we've already processed (to avoid duplicates with data channel)
  const processedTranscriptionsRef = useRef<Set<string>>(new Set());
  
  // Process transcriptions from LiveKit's transcription service
  useEffect(() => {
    if (!transcriptions || transcriptions.length === 0) return;
    
    console.log("[LiveKitCall] 🎙️ Transcriptions received:", transcriptions.length, transcriptions);
    
    transcriptions.forEach((transcription) => {
      const participantIdentity = transcription.participantIdentity || "";
      const text = transcription.text || "";
      const isFinal = transcription.isFinal !== false;
      const segmentId = transcription.id || `${participantIdentity}-${text.substring(0, 20)}`;
      const trackSid = (transcription as { trackSid?: string }).trackSid || "";
      
      // Skip if already processed
      if (processedTranscriptionsRef.current.has(segmentId)) {
        return;
      }
      
      console.log("[LiveKitCall] 🎙️ Transcription FULL DEBUG:", {
        participant: participantIdentity,
        trackSid: trackSid,
        text: text.substring(0, 50),
        isFinal,
        segmentId,
        fullTranscription: transcription,
      });
      
      // Determine speaker based on participant identity
      let speaker = "AI"; // Default to AI unless it's clearly a patient or nurse
      const lowerIdentity = participantIdentity.toLowerCase();
      
      // Check for patient first (most specific)
      if (lowerIdentity.includes("patient")) {
        speaker = "Patient";
      } 
      // Check for nurse
      else if (lowerIdentity.includes("nurse")) {
        speaker = "Nurse";
      }
      // Everything else is AI (agent, ai, assistant, empty, unknown, etc.)
      else {
        speaker = "AI";
        if (lowerIdentity && lowerIdentity !== "" && !lowerIdentity.includes("agent") && !lowerIdentity.includes("ai")) {
          console.log(`[LiveKitCall] 📝 Non-standard identity "${participantIdentity}" - treating as AI`);
        }
      }
      
      console.log(`[LiveKitCall] 🔍 Speaker detected: ${speaker} (identity: "${participantIdentity}")`);
      
      // Only process final transcriptions to avoid duplicates
      if (isFinal && text.trim()) {
        // Mark as processed
        processedTranscriptionsRef.current.add(segmentId);
        
        const time = new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        });
        
        setTranscript((prev) => {
          // Check for duplicates (same speaker and similar text)
          const isDuplicate = prev.some(entry => 
            entry.speaker === speaker && 
            (entry.text === text || entry.text.includes(text) || text.includes(entry.text))
          );
          
          if (isDuplicate) {
            console.log("[LiveKitCall] ⚠️ Duplicate transcription, skipping");
            return prev;
          }
          
          return [...prev, { speaker, text, time, isPartial: false }];
        });
        
        // Send nurse speech to the agent for transcript (so it appears in reports)
        if (speaker === "Nurse" && localParticipant) {
          console.log("[LiveKitCall] 📤 Sending nurse speech to agent for transcript");
          const msg = JSON.stringify({
            type: "nurse_speech",
            role: "nurse",
            text: text,
          });
          const data = new TextEncoder().encode(msg);
          localParticipant.publishData(data, { reliable: true, topic: "lk-chat" });
        }
      }
    });
  }, [transcriptions, localParticipant]);

  // Check if AI is speaking - agent identities can vary
  // Agent identities typically start with "agent-" or contain "agent"
  const aiParticipant = participants.find(
    (p) => {
      const identity = p.identity?.toLowerCase() || "";
      const isAgent = 
        identity.includes("agent") ||
        identity.includes("ai") ||
        (!identity.startsWith("patient") && 
         !identity.startsWith("nurse") && 
         identity !== "" &&
         !identity.startsWith("user"));
      
      if (isAgent) {
        console.log(`[LiveKitCall] Found AI participant: ${p.identity}`);
      }
      return isAgent;
    }
  ) as Participant | undefined;

  // Find patient participant
  const patientParticipant = participants.find(
    (p) => p.identity?.toLowerCase().startsWith("patient")
  ) as Participant | undefined;
  
  // Log all participants for debugging
  useEffect(() => {
    console.log(`[LiveKitCall] All participants:`, participants.map(p => ({
      identity: p.identity,
      isLocal: p.isLocal,
      kind: p.kind
    })));
  }, [participants]);

  // Track AI speaking state manually
  useEffect(() => {
    if (!aiParticipant) {
      setAiIsSpeaking(false);
      return;
    }

    const handleSpeakingChanged = (speaking: boolean) => {
      setAiIsSpeaking(speaking);
    };

    aiParticipant.on("isSpeakingChanged", handleSpeakingChanged);
    return () => {
      aiParticipant.off("isSpeakingChanged", handleSpeakingChanged);
    };
  }, [aiParticipant]);

  // Initialize and enforce nurse mic as DISABLED and MUTED in AI mode
  useEffect(() => {
    if (!localParticipant) return;
    
    // Force disable AND mute mic
    const disableAndMuteMic = async () => {
      try {
        if (mode === 'ai') {
          // 1. Disable mic (unpublish track)
          if (localParticipant.isMicrophoneEnabled) {
            await localParticipant.setMicrophoneEnabled(false);
            console.log("[LiveKitCall] Mic track disabled");
          }
          
          // 2. Also mute the mic track directly if it exists
          const micPub = localParticipant.getTrackPublication(Track.Source.Microphone);
          if (micPub?.track) {
            await micPub.mute();
            console.log("[LiveKitCall] Mic track MUTED");
          }
          
          // 3. Stop the underlying media stream track
          const audioTracks = localParticipant.audioTrackPublications;
          audioTracks.forEach((pub) => {
            if (pub.track?.mediaStreamTrack) {
              pub.track.mediaStreamTrack.enabled = false;
              console.log("[LiveKitCall] MediaStreamTrack disabled");
            }
          });
          
          setIsMuted(true);
        }
        
        if (!micInitializedRef.current) {
          micInitializedRef.current = true;
          console.log("[LiveKitCall] Nurse mic initialized as DISABLED in AI mode");
        }
      } catch (err) {
        console.error("[LiveKitCall] Error disabling/muting mic:", err);
      }
    };
    
    disableAndMuteMic();
    
    // Re-check periodically to ensure mic stays disabled
    const interval = setInterval(disableAndMuteMic, 1000);
    
    return () => {
      clearInterval(interval);
    };
  }, [localParticipant, mode]);

  // Monitor connection state and handle reconnection
  useEffect(() => {
    if (!room) return;

    const handleConnectionStateChange = (state: ConnectionState) => {
      console.log(`[LiveKitCall] Connection state changed: ${state}`);
      setConnectionState(state);
      
      if (state === ConnectionState.Disconnected) {
        console.log("[LiveKitCall] ⚠️ Connection lost - will attempt to reconnect");
        setReconnecting(true);
        reconnectAttemptsRef.current = 0;
      } else if (state === ConnectionState.Connecting) {
        setReconnecting(true);
      } else if (state === ConnectionState.Connected) {
        setReconnecting(false);
        reconnectAttemptsRef.current = 0;
        console.log("[LiveKitCall] ✅ Connection established");
      } else if (state === ConnectionState.Reconnecting) {
        setReconnecting(true);
        console.log("[LiveKitCall] 🔄 Reconnecting...");
      }
    };

    const handleReconnecting = () => {
      console.log("[LiveKitCall] 🔄 Reconnecting...");
      setReconnecting(true);
    };

    const handleReconnected = () => {
      console.log("[LiveKitCall] ✅ Reconnected successfully");
      setReconnecting(false);
      reconnectAttemptsRef.current = 0;
    };

    // Set initial state
    if (room.state) {
      setConnectionState(room.state);
      if (room.state === ConnectionState.Connected) {
        setReconnecting(false);
      }
    }

    // Listen to connection events
    room.on(RoomEvent.ConnectionStateChanged, handleConnectionStateChange);
    room.on(RoomEvent.Reconnecting, handleReconnecting);
    room.on(RoomEvent.Reconnected, handleReconnected);

    return () => {
      room.off(RoomEvent.ConnectionStateChanged, handleConnectionStateChange);
      room.off(RoomEvent.Reconnecting, handleReconnecting);
      room.off(RoomEvent.Reconnected, handleReconnected);
    };
  }, [room]);

  // Track nurse speaking state (for when mic is enabled)
  useEffect(() => {
    if (!localParticipant) return;

    const handleSpeakingChanged = (speaking: boolean) => {
      setNurseIsSpeaking(speaking);
    };

    localParticipant.on("isSpeakingChanged", handleSpeakingChanged);
    return () => {
      localParticipant.off("isSpeakingChanged", handleSpeakingChanged);
    };
  }, [localParticipant]);

  // Monitor mic state and enforce AI mode restrictions aggressively
  useEffect(() => {
    if (!localParticipant || !room) return;

    const enforceMicMuted = async () => {
      if (mode !== 'ai') return;
      
      // Disable mic track
      if (localParticipant.isMicrophoneEnabled) {
        console.log("[LiveKitCall] WARNING: Mic enabled in AI mode - forcing disable");
        await localParticipant.setMicrophoneEnabled(false);
      }
      
      // Mute all audio tracks
      localParticipant.audioTrackPublications.forEach(async (pub) => {
        if (pub.track) {
          if (!pub.isMuted) {
            await pub.mute();
            console.log("[LiveKitCall] Audio track muted");
          }
          // Also disable the media stream track
          if (pub.track.mediaStreamTrack) {
            pub.track.mediaStreamTrack.enabled = false;
          }
        }
      });
      
      setIsMuted(true);
    };

    // Check immediately
    enforceMicMuted();

    // Listen for track published/subscribed events
    const handleTrackEvent = () => {
      enforceMicMuted();
    };

    room.on("localTrackPublished", handleTrackEvent);
    room.on("trackSubscribed", handleTrackEvent);
    localParticipant.on("trackMuted", handleTrackEvent);
    localParticipant.on("trackUnmuted", handleTrackEvent);
    
    return () => {
      room.off("localTrackPublished", handleTrackEvent);
      room.off("trackSubscribed", handleTrackEvent);
      localParticipant.off("trackMuted", handleTrackEvent);
      localParticipant.off("trackUnmuted", handleTrackEvent);
    };
  }, [localParticipant, room, mode]);

  // Patient should use patient-portal page to receive calls - no auto-open needed

  // Listen for data messages from the AI agent
  const { message: dataMessage } = useDataChannel("lk-chat");

  useEffect(() => {
    if (!dataMessage) return;

    console.log("[LiveKitCall] 📨 Raw data message received:", {
      topic: dataMessage.topic,
      payloadLength: dataMessage.payload?.byteLength,
      kind: dataMessage.kind,
    });

    try {
      const text = new TextDecoder().decode(dataMessage.payload);
      const msg = JSON.parse(text);

      console.log("[LiveKitCall] ✅ Parsed data message:", {
        type: msg.type,
        reason: msg.reason,
        hasSummary: !!msg.summary,
        hasDiagnosis: !!msg.diagnosis,
        fullMessage: msg,
      });

      if (msg.type === "ai_summary" && msg.summary) {
        console.log("[LiveKitCall] ✅ Processing ai_summary:", msg.summary);
        setCurrentSummary(msg.summary);
        // Use ref to avoid dependency issues
        onSummaryReceivedRef.current(msg.summary);
        // Auto-show reports when summary is received
        setShowReports(true);
      } else if (msg.type === "ai_summary") {
        console.warn("[LiveKitCall] ⚠️ ai_summary message missing summary field:", msg);
      }

      if (msg.type === "differential_diagnosis" && msg.diagnosis) {
        console.log("[LiveKitCall] ✅ Processing differential_diagnosis:", msg.diagnosis);
        setCurrentDiagnosis(msg.diagnosis);
        // Use ref to avoid dependency issues
        onDiagnosisReceivedRef.current(msg.diagnosis);
        // Auto-show reports when diagnosis is received
        setShowReports(true);
      } else if (msg.type === "differential_diagnosis") {
        console.warn("[LiveKitCall] ⚠️ differential_diagnosis message missing diagnosis field:", msg);
      }

      if (msg.type === "transcript" && !msg.is_partial) {
        // Only process final transcripts (not partial ones from streaming)
        const time = new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        });
        
        console.log("[LiveKitCall] 📝 Data channel transcript:", {
          speaker: msg.speaker,
          text: msg.text?.substring(0, 50),
        });
        
        // Check if this transcript already exists to prevent duplicates
        setTranscript((prev) => {
          const speaker = msg.speaker || "AI";
          
          // More thorough duplicate check - check recent entries (not just last)
          const isDuplicate = prev.slice(-5).some(entry => {
            // Same speaker and same/similar text
            if (entry.speaker === speaker) {
              if (entry.text === msg.text) return true;
              // Check if texts are very similar (one contains the other)
              if (entry.text.includes(msg.text) || msg.text.includes(entry.text)) {
                // Only if the lengths are similar (within 20%)
                const lenRatio = Math.min(entry.text.length, msg.text.length) / 
                                 Math.max(entry.text.length, msg.text.length);
                if (lenRatio > 0.8) return true;
              }
            }
            return false;
          });
          
          if (isDuplicate) {
            console.log("[LiveKitCall] ⚠️ Skipping duplicate data channel transcript");
            return prev;
          }
          
          // Remove any partial entry from the same speaker (replace with final)
          const filtered = prev.filter((entry, idx) => {
            if (idx === prev.length - 1 && 
                entry.speaker === speaker && 
                entry.isPartial) {
              return false; // Remove the partial entry
            }
            return true;
          });
          
          return [
            ...filtered,
            { speaker, text: msg.text, time, isPartial: false },
          ];
        });
        
        // Clear the debounce ref when final transcript arrives
        if (transcriptDebounceRef.current) {
          clearTimeout(transcriptDebounceRef.current);
          transcriptDebounceRef.current = null;
        }
        lastTranscriptKeyRef.current = "";
      }

      // Handle streaming transcript updates (word-by-word)
      if (msg.type === "transcript_stream" && msg.is_partial) {
        // Prevent infinite loops by checking if this is a duplicate update
        const updateKey = `${msg.speaker}-${msg.text}-${Math.floor((msg.timestamp || Date.now()) / 100)}`;
        if (lastTranscriptKeyRef.current === updateKey) {
          // Skip duplicate updates
          return;
        }
        
        // Clear any pending timeout
        if (transcriptDebounceRef.current) {
          clearTimeout(transcriptDebounceRef.current);
        }
        
        // Debounce rapid updates to prevent infinite loops
        transcriptDebounceRef.current = setTimeout(() => {
          setTranscript((prev) => {
            const lastEntry = prev[prev.length - 1];
            // If last entry is from same speaker and was partial, update it
            if (lastEntry && lastEntry.speaker === msg.speaker && lastEntry.isPartial) {
              // Only update if text actually changed
              if (lastEntry.text !== msg.text) {
                lastTranscriptKeyRef.current = updateKey;
                return [
                  ...prev.slice(0, -1),
                  { ...lastEntry, text: msg.text, isPartial: true },
                ];
              }
              return prev; // No change, return same array to prevent re-render
            }
            // Otherwise, add new partial entry
            const time = new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            });
            lastTranscriptKeyRef.current = updateKey;
            return [
              ...prev,
              { speaker: msg.speaker || "AI", text: msg.text, time, isPartial: true },
            ];
          });
        }, 100); // Debounce to 100ms to prevent rapid updates
      }
    } catch (error) {
      console.error("[LiveKitCall] ❌ Error parsing data message:", error);
      console.error("[LiveKitCall] Raw payload:", dataMessage.payload);
    }
    // Only depend on dataMessage - callbacks are stored in refs
  }, [dataMessage]);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [transcript]);

  // Send control message to AI agent
  const sendControlMessage = useCallback(
    async (type: string, paused?: boolean, topic?: string) => {
      if (!localParticipant) return;

      const msg = JSON.stringify({
        type,
        role: "nurse",
        ...(paused !== undefined && { paused }),
      });

      const data = new TextEncoder().encode(msg);
      await localParticipant.publishData(data, { 
        reliable: true,
        ...(topic && { topic })
      });
    },
    [localParticipant]
  );
  
  // Test function to manually request reports
  const handleTestReports = useCallback(async () => {
    console.log("[LiveKitCall] 🧪 TEST: Requesting reports manually");
    await sendControlMessage("test_reports", undefined, "lk-chat");
  }, [sendControlMessage]);

  // Handle Take Over (Nurse mode)
  const handleTakeOver = async () => {
    setMode('nurse');
    // Enable and unmute nurse mic when taking over from AI
    if (localParticipant) {
      try {
        // Enable mic (publish track)
        await localParticipant.setMicrophoneEnabled(true);
        
        // Unmute the track
        const micPub = localParticipant.getTrackPublication(Track.Source.Microphone);
        if (micPub) {
          await micPub.unmute();
        }
        
        // Enable the media stream track
        localParticipant.audioTrackPublications.forEach((pub) => {
          if (pub.track?.mediaStreamTrack) {
            pub.track.mediaStreamTrack.enabled = true;
          }
        });
        
        setIsMuted(false);
        console.log("[LiveKitCall] Nurse mic ENABLED and UNMUTED for takeover");
      } catch (err) {
        console.error("[LiveKitCall] Error enabling mic:", err);
      }
    }
    await sendControlMessage("ai_control", true, "lk-chat");
    console.log("[LiveKitCall] Nurse took over - AI will listen silently (sent to lk-chat)");
  };

  // Handle Return to AI
  const handleReturnToAI = async () => {
    setMode('ai');
    // Disable AND mute nurse mic when returning to AI assistant mode
    if (localParticipant) {
      try {
        // Mute all audio tracks first
        localParticipant.audioTrackPublications.forEach(async (pub) => {
          if (pub.track) {
            await pub.mute();
            if (pub.track.mediaStreamTrack) {
              pub.track.mediaStreamTrack.enabled = false;
            }
          }
        });
        
        // Then disable mic (unpublish track)
        await localParticipant.setMicrophoneEnabled(false);
        
        setIsMuted(true);
        console.log("[LiveKitCall] Nurse mic DISABLED and MUTED - returning to AI mode");
      } catch (err) {
        console.error("[LiveKitCall] Error disabling mic:", err);
      }
    }
    await sendControlMessage("ai_control", false, "lk-chat");
    console.log("[LiveKitCall] Returned to AI - Differential diagnosis will be generated (sent to lk-chat)");
  };

  // Handle Mute Toggle (only available in Nurse mode)
  const handleMuteToggle = async () => {
    if (mode !== 'nurse') return; // Only allow in nurse mode
    
    if (localParticipant) {
      const newMuteState = !isMuted;
      await localParticipant.setMicrophoneEnabled(!newMuteState);
      setIsMuted(newMuteState);
    }
  };

  const handleEndCall = async () => {
    console.log("[LiveKitCall] 🔴 End call button clicked - sending end_call message to agent");
    try {
      // IMPORTANT: Send to "lk-chat" topic so agent receives it
      await sendControlMessage("end_call", undefined, "lk-chat");
      console.log("[LiveKitCall] ✅ End call message sent successfully to lk-chat topic");
      console.log("[LiveKitCall] ⏳ Waiting for final summary and diagnosis from agent...");
    } catch (error) {
      console.error("[LiveKitCall] ❌ Error sending end_call message:", error);
    }

    // Clear the incoming call status for the patient
    try {
      await fetch(`/api/patient-call-status?patientId=${patientId}`, {
        method: "DELETE",
      });
      console.log("[LiveKitCall] Patient call status cleared for:", patientId);
    } catch (e) {
      console.warn("[LiveKitCall] Could not clear patient call status:", e);
    }
    
    // Give agent time to generate and send reports before disconnecting
    setTimeout(() => {
      console.log("[LiveKitCall] Disconnecting from room...");
      room.disconnect();
      onCallEnd();
    }, 5000); // Increased timeout to allow reports to be sent
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
            connectionState === ConnectionState.Connected 
              ? "bg-emerald-500" 
              : connectionState === ConnectionState.Connecting || reconnecting
                ? "bg-amber-500" 
                : "bg-red-500"
          }`}>
            {connectionState === ConnectionState.Connected ? (
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (connectionState === ConnectionState.Connecting || reconnecting) ? (
              <svg className="h-4 w-4 text-white animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            ) : (
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          <div>
            <p className={`text-xs font-medium ${
              connectionState === ConnectionState.Connected 
                ? "text-emerald-400" 
                : connectionState === ConnectionState.Connecting
                  ? "text-amber-400"
                  : reconnecting 
                    ? "text-amber-400" 
                    : "text-red-400"
            }`}>
              {connectionState === ConnectionState.Connected 
                ? "Encrypted Call" 
                : connectionState === ConnectionState.Connecting
                  ? "Connecting..."
                  : reconnecting 
                    ? "Reconnecting..." 
                    : "Connection Lost"}
            </p>
            <p className="text-[10px] text-white/50">HIPAA Compliant</p>
          </div>
        </div>
        <CallTimer startTime={callStartTime} />
      </div>

      {/* Main call area - Participant Windows Only */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Mode indicator at top */}
        <div className={`flex items-center gap-2 px-5 py-2.5 rounded-full mb-8 ${
          mode === 'ai' 
            ? "bg-emerald-500/20 border border-emerald-500/30" 
            : "bg-amber-500/20 border border-amber-500/30"
        }`}>
          <span className={`h-2.5 w-2.5 rounded-full ${
            mode === 'ai' ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
          }`} />
          <p className={`text-sm font-medium ${
            mode === 'ai' ? "text-emerald-300" : "text-amber-300"
          }`}>
            {mode === 'ai' 
              ? (aiIsSpeaking ? "AI Speaking to Patient..." : "AI Listening to Patient...") 
              : (nurseIsSpeaking ? "You're Speaking..." : "Nurse Mode – AI Listening Silently")}
          </p>
        </div>

        {/* Participant Windows Grid - Main Focus */}
        <div className="grid grid-cols-3 gap-6 w-full max-w-3xl mb-8">
          {/* Patient Window */}
          <div className={`bg-slate-800/60 backdrop-blur-sm rounded-2xl border p-6 flex flex-col items-center ${
            patientParticipant ? "border-sky-500/50" : "border-slate-700/50 opacity-60"
          }`}>
            <div className="relative mb-4">
              <div className={`h-24 w-24 rounded-full flex items-center justify-center shadow-xl ${
                patientParticipant 
                  ? "bg-gradient-to-br from-sky-400 to-indigo-500 shadow-sky-500/20" 
                  : "bg-gradient-to-br from-slate-500 to-slate-600 shadow-slate-500/20"
              }`}>
                <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              {/* Connection status indicator */}
              <div className={`absolute -bottom-1 -right-1 h-7 w-7 rounded-full flex items-center justify-center ${
                patientParticipant 
                  ? (!aiIsSpeaking && !nurseIsSpeaking ? "bg-emerald-500 animate-pulse" : "bg-emerald-500")
                  : "bg-slate-500"
              }`}>
                {patientParticipant ? (
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
            </div>
            <p className="text-base font-semibold text-white truncate max-w-full">{patientName}</p>
            <p className="text-xs text-sky-400 mb-2">Patient</p>
            {/* Connection status badge */}
            <div className={`px-3 py-1 rounded-full text-xs mb-1 ${
              patientParticipant 
                ? "bg-emerald-500/20 text-emerald-300" 
                : "bg-amber-500/20 text-amber-300"
            }`}>
              {patientParticipant ? "● Connected" : "○ Waiting..."}
            </div>
            {/* Speaking status */}
            {patientParticipant && (
              <div className={`px-2 py-0.5 rounded text-[10px] ${
                !aiIsSpeaking && !nurseIsSpeaking 
                  ? "bg-sky-500/20 text-sky-300" 
                  : "bg-slate-600/50 text-slate-400"
              }`}>
                {!aiIsSpeaking && !nurseIsSpeaking ? "Speaking" : "Listening"}
              </div>
            )}
          </div>

          {/* Nurse Window (You) */}
          <div className={`bg-slate-800/60 backdrop-blur-sm rounded-2xl border p-6 flex flex-col items-center ${
            mode === 'nurse' ? "border-amber-500/50 ring-2 ring-amber-500/20" : "border-amber-500/30"
          }`}>
            <div className="relative mb-4">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl shadow-amber-500/20">
                <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              {/* Mic status indicator */}
              <div className={`absolute -bottom-1 -right-1 h-7 w-7 rounded-full flex items-center justify-center ${
                nurseIsSpeaking ? "bg-emerald-500 animate-pulse" : mode === 'ai' ? "bg-red-500" : "bg-emerald-500"
              }`}>
                {mode === 'ai' ? (
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
            <p className="text-base font-semibold text-white">You</p>
            <p className="text-xs text-amber-400 mb-2">Nurse</p>
            {/* Connection status badge */}
            <div className="px-3 py-1 rounded-full text-xs mb-1 bg-emerald-500/20 text-emerald-300">
              ● Connected
            </div>
            {/* Speaking/Mic status */}
            <div className={`px-2 py-0.5 rounded text-[10px] ${
              nurseIsSpeaking 
                ? "bg-amber-500/20 text-amber-300" 
                : mode === 'ai'
                  ? "bg-red-500/20 text-red-300"
                  : "bg-slate-600/50 text-slate-400"
            }`}>
              {nurseIsSpeaking ? "Speaking" : mode === 'ai' ? "Mic Off" : "Ready"}
            </div>
          </div>

          {/* AI Assistant Window */}
          <div className={`bg-slate-800/60 backdrop-blur-sm rounded-2xl border p-6 flex flex-col items-center ${
            aiParticipant 
              ? (mode === 'ai' ? "border-emerald-500/50 ring-2 ring-emerald-500/20" : "border-emerald-500/30")
              : "border-slate-700/50 opacity-60"
          }`}>
            <div className="relative mb-4">
              <div className={`h-24 w-24 rounded-full flex items-center justify-center shadow-xl ${
                aiParticipant 
                  ? "bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-500/20" 
                  : "bg-gradient-to-br from-slate-500 to-slate-600 shadow-slate-500/20"
              }`}>
                <svg className="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </div>
              {/* Connection/speaking indicator */}
              <div className={`absolute -bottom-1 -right-1 h-7 w-7 rounded-full flex items-center justify-center ${
                aiParticipant 
                  ? (aiIsSpeaking && mode === 'ai' ? "bg-emerald-500 animate-pulse" : "bg-emerald-500")
                  : "bg-slate-500"
              }`}>
                {aiParticipant ? (
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
            </div>
            <p className="text-base font-semibold text-white">AI Assistant</p>
            <p className="text-xs text-emerald-400 mb-2">Medical AI</p>
            {/* Connection status badge */}
            <div className={`px-3 py-1 rounded-full text-xs mb-1 ${
              aiParticipant 
                ? "bg-emerald-500/20 text-emerald-300" 
                : "bg-amber-500/20 text-amber-300"
            }`}>
              {aiParticipant ? "● Connected" : "○ Connecting..."}
            </div>
            {/* Speaking status */}
            {aiParticipant && (
              <div className={`px-2 py-0.5 rounded text-[10px] ${
                aiIsSpeaking && mode === 'ai'
                  ? "bg-emerald-500/20 text-emerald-300" 
                  : mode === 'nurse'
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-slate-600/50 text-slate-400"
              }`}>
                {aiIsSpeaking && mode === 'ai' ? "Speaking" : mode === 'nurse' ? "Observing" : "Ready"}
              </div>
            )}
          </div>
        </div>

        {/* Mode Control buttons */}
        <div className="flex gap-4 mb-4">
          <button
            type="button"
            onClick={handleTakeOver}
            disabled={mode === 'nurse'}
            className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
              mode === 'nurse'
                ? "bg-white/10 text-white/30 cursor-not-allowed"
                : "bg-amber-500 text-white hover:bg-amber-600 shadow-lg shadow-amber-500/30"
            }`}
          >
            Take Over from AI
          </button>
          <button
            type="button"
            onClick={handleReturnToAI}
            disabled={mode === 'ai'}
            className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
              mode === 'ai'
                ? "bg-white/10 text-white/30 cursor-not-allowed"
                : "bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/30"
            }`}
          >
            Return to AI
          </button>
        </div>
      </div>

      {/* Reports Panel (Summary & Differential Diagnosis) */}
      {showReports && (
        <div className="absolute top-20 right-4 w-96 max-h-[calc(100vh-8rem)] bg-slate-800/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-40">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-700/50">
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-xs font-semibold text-white">AI Reports</p>
              {!currentSummary && !currentDiagnosis && (
                <span className="text-[10px] text-white/50">(Waiting for data...)</span>
              )}
            </div>
            <button
              onClick={() => setShowReports(false)}
              className="text-white/50 hover:text-white transition-colors"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="overflow-y-auto max-h-[calc(100vh-12rem)] p-4 space-y-4">
            {/* Placeholder when no reports yet */}
            {!currentSummary && !currentDiagnosis && (
              <div className="text-center py-8">
                <div className="animate-pulse flex flex-col items-center gap-3">
                  <svg className="h-8 w-8 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-xs text-white/40">Analyzing conversation...</p>
                  <p className="text-[10px] text-white/30">Summary & diagnosis will appear<br/>after patient speaks</p>
                </div>
              </div>
            )}
            
            {/* Symptom Summary */}
            {currentSummary && (
              <div className="bg-slate-700/30 rounded-lg p-3 border border-slate-600/50">
                <h3 className="text-xs font-semibold text-emerald-300 mb-2 flex items-center gap-1">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Symptom Summary
                </h3>
                <div className="space-y-1.5 text-[11px] text-white/80">
                  <p><span className="font-medium text-white/90">Chief Complaint:</span> {currentSummary.chief_complaint}</p>
                  <p><span className="font-medium text-white/90">Symptoms:</span> {currentSummary.symptoms.join(", ")}</p>
                  <p><span className="font-medium text-white/90">Onset:</span> {currentSummary.onset}</p>
                  <p><span className="font-medium text-white/90">Severity:</span> <span className="text-amber-300">{currentSummary.severity}</span></p>
                  {currentSummary.risk_flags.length > 0 && (
                    <p><span className="font-medium text-red-300">Risk Flags:</span> {currentSummary.risk_flags.join(", ")}</p>
                  )}
                  <p><span className="font-medium text-white/90">Attention:</span> {currentSummary.recommended_attention}</p>
                </div>
              </div>
            )}

            {/* Differential Diagnosis */}
            {currentDiagnosis && (
              <div className="bg-amber-900/20 rounded-lg p-3 border border-amber-700/50">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-semibold text-amber-300 flex items-center gap-1">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Differential Diagnosis
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                    currentDiagnosis.urgency_level === "emergent" 
                      ? "bg-red-500/30 text-red-300" 
                      : currentDiagnosis.urgency_level === "urgent"
                        ? "bg-amber-500/30 text-amber-300"
                        : "bg-green-500/30 text-green-300"
                  }`}>
                    {currentDiagnosis.urgency_level.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2 text-[11px]">
                  {currentDiagnosis.identified_symptoms.length > 0 && (
                    <div>
                      <p className="font-medium text-white/90 mb-1">Symptoms:</p>
                      <div className="flex flex-wrap gap-1">
                        {currentDiagnosis.identified_symptoms.map((symptom, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 bg-amber-800/30 rounded text-[10px] text-amber-200">
                            {symptom}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <p className="font-medium text-white/90 mb-1.5">Possible Conditions:</p>
                    <div className="space-y-1.5">
                      {currentDiagnosis.differential_diagnosis.slice(0, 3).map((dx, idx) => (
                        <div key={idx} className={`p-2 rounded border ${
                          dx.probability === "high" 
                            ? "bg-red-900/20 border-red-700/50" 
                            : dx.probability === "medium"
                              ? "bg-amber-900/20 border-amber-700/50"
                              : "bg-slate-700/20 border-slate-600/50"
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-white/90 text-[10px]">{idx + 1}. {dx.condition}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                              dx.probability === "high" 
                                ? "bg-red-500/30 text-red-300" 
                                : dx.probability === "medium"
                                  ? "bg-amber-500/30 text-amber-300"
                                  : "bg-slate-500/30 text-slate-300"
                            }`}>
                              {dx.probability}
                            </span>
                          </div>
                          <p className="text-[10px] text-white/70">{dx.reasoning}</p>
                          {dx.red_flags.length > 0 && (
                            <p className="text-[9px] text-red-300 mt-1">⚠️ {dx.red_flags.join(", ")}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {currentDiagnosis.recommended_tests.length > 0 && (
                    <div>
                      <p className="font-medium text-white/90 mb-1">Recommended Tests:</p>
                      <ul className="space-y-0.5 text-[10px] text-white/70">
                        {currentDiagnosis.recommended_tests.map((test, idx) => (
                          <li key={idx} className="flex items-center gap-1">
                            <span className="h-1 w-1 rounded-full bg-amber-400"></span>
                            {test}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {currentDiagnosis.clinical_notes && (
                    <div className="pt-2 border-t border-amber-700/30">
                      <p className="font-medium text-white/90 mb-1">Clinical Notes:</p>
                      <p className="text-[10px] text-white/70 italic">{currentDiagnosis.clinical_notes}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Transcript panel (collapsible) */}
      {showTranscript && (
        <div className="absolute bottom-32 left-4 right-4 max-h-48 bg-slate-800/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
            <p className="text-xs font-medium text-white/70">Live Transcript</p>
            <button
              onClick={() => setShowTranscript(false)}
              className="text-white/50 hover:text-white"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div ref={transcriptRef} className="p-4 space-y-2 overflow-y-auto max-h-32">
            {transcript.length === 0 ? (
              <p className="text-xs text-white/40 text-center py-4">
                Transcript will appear as the conversation progresses...
              </p>
            ) : (
              transcript.map((line, idx) => (
                <div key={idx} className="flex gap-2 text-xs">
                  <span className="text-white/30 shrink-0">{line.time}</span>
                  <span className={`font-medium ${
                    line.speaker === "AI" ? "text-emerald-400" : 
                    line.speaker === "Nurse" ? "text-sky-400" : "text-white/70"
                  }`}>
                    {line.speaker}:
                  </span>
                  <span className={`text-white/80 ${line.isPartial ? "opacity-70 italic" : ""}`}>
                    {line.text}
                    {line.isPartial && <span className="ml-1 animate-pulse">▋</span>}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Bottom controls */}
      <div className="px-6 py-8">
        <div className="flex items-center justify-center gap-4">
          {/* Mute button - Only enabled in Nurse mode */}
          <button
            type="button"
            onClick={handleMuteToggle}
            disabled={mode === 'ai'}
            title={mode === 'ai' ? "Microphone disabled in AI mode" : "Toggle microphone"}
            className={`h-14 w-14 rounded-full flex items-center justify-center transition-all ${
              mode === 'ai'
                ? "bg-slate-700 cursor-not-allowed opacity-50" 
                : isMuted 
                  ? "bg-red-500 hover:bg-red-600" 
                  : "bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/30"
            }`}
          >
            {isMuted || mode === 'ai' ? (
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            )}
          </button>

          {/* Speaker button */}
          <button
            type="button"
            onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            className={`h-14 w-14 rounded-full flex items-center justify-center transition-all ${
              !isSpeakerOn ? "bg-white/10" : "bg-white/20"
            }`}
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          </button>

          {/* Transcript toggle */}
          <button
            type="button"
            onClick={() => setShowTranscript(!showTranscript)}
            className={`h-14 w-14 rounded-full flex items-center justify-center transition-all ${
              showTranscript ? "bg-sky-500" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </button>

          {/* Reports toggle - always visible */}
          <button
            type="button"
            onClick={() => setShowReports(!showReports)}
            className={`h-14 w-14 rounded-full flex items-center justify-center transition-all relative ${
              showReports ? "bg-emerald-500" : "bg-white/10 hover:bg-white/20"
            }`}
            title="View AI Reports"
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {(currentSummary || currentDiagnosis) && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-white"></span>
                </span>
              )}
          </button>

          {/* End call button */}
          <button
            type="button"
            onClick={handleEndCall}
            className="h-14 w-14 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition-all shadow-lg shadow-red-500/30"
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z" />
            </svg>
          </button>
        </div>

        {/* Button labels */}
        <div className="flex items-center justify-center gap-4 mt-3">
          <span className={`w-14 text-center text-[10px] ${mode === 'ai' ? "text-white/20" : "text-white/40"}`}>
            {mode === 'ai' ? "Disabled" : isMuted ? "Unmute" : "Mute"}
          </span>
          <span className="w-14 text-center text-[10px] text-white/40">Speaker</span>
          <span className="w-14 text-center text-[10px] text-white/40">Transcript</span>
          <span className="w-14 text-center text-[10px] text-white/40">Reports</span>
          <span className="w-14 text-center text-[10px] text-white/40">End</span>
        </div>
      </div>

      {/* Render audio */}
      <RoomAudioRenderer />
    </div>
  );
}

// Main component that fetches token and creates room
export default function LiveKitCall({
  patientId,
  patientName,
  patientAge,
  conditions,
  vitals,
  medicalHistory,
  onCallEnd,
  onSummaryReceived,
  onDiagnosisReceived,
}: LiveKitCallProps) {
  const [token, setToken] = useState<string | null>(null);
  const [livekitUrl, setLivekitUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(true);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    async function fetchToken() {
      try {
        const roomName = `patient-${patientId}`;
        const identity = `nurse-${Date.now()}`;

        // First, notify the patient of incoming call
        // patientId is already in the correct format (e.g., "p1", "p2", "p3")
        try {
          await fetch("/api/patient-call-status", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              patientId: patientId, // Use patientId directly (p1, p2, p3, etc.)
              roomName,
              callerName: "Nurse",
            }),
          });
          console.log("[LiveKitCall] Patient notified of incoming call for:", patientId);
        } catch (e) {
          console.warn("[LiveKitCall] Could not notify patient:", e);
        }

        const res = await fetch("/api/livekit-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomName,
            identity,
            metadata: { 
              patientName,
              patientAge,
              conditions,
              vitals,
              medicalHistory,
            },
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to get token");
        }

        const data = await res.json();
        setToken(data.token);
        setLivekitUrl(data.url || process.env.NEXT_PUBLIC_LIVEKIT_URL);
        setIsConnecting(false);
      } catch (err) {
        console.error("[LiveKitCall] Token error:", err);
        setError(err instanceof Error ? err.message : "Failed to connect");
        setIsConnecting(false);
      }
    }

    fetchToken();
  }, [patientId, patientName, patientAge, conditions, vitals, medicalHistory]);

  if (error) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 px-6">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-red-500/20 flex items-center justify-center">
            <svg className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Connection Error</h2>
          <p className="text-sm text-white/60 mb-4">{error}</p>
          <p className="text-xs text-white/40 mb-6">
            Make sure LIVEKIT_URL, LIVEKIT_API_KEY, and LIVEKIT_API_SECRET are set in your .env.local file.
          </p>
          <button
            type="button"
            onClick={onCallEnd}
            className="px-6 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (isConnecting || !token || !livekitUrl) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-sky-500/20 flex items-center justify-center animate-pulse">
            <svg className="h-10 w-10 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Connecting...</h2>
          <p className="text-sm text-white/60">Establishing secure voice connection</p>
          <div className="mt-6 flex items-center justify-center gap-1">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <LiveKitRoom
      serverUrl={livekitUrl}
      token={token}
      connect={true}
      audio={false}  // Don't auto-enable mic - nurse mic controlled manually
      video={false}
      onDisconnected={(reason) => {
        console.log("[LiveKitCall] Disconnected:", reason);
        // Don't immediately call onCallEnd - let reconnection logic handle it
        // Only call onCallEnd if it's an intentional disconnect
        if (reason === "USER_REASON" || reason === "CLIENT_REQUESTED") {
          console.log("[LiveKitCall] Intentional disconnect - ending call");
          onCallEnd();
        } else {
          console.log("[LiveKitCall] Unexpected disconnect - will attempt to reconnect");
          // Don't call onCallEnd - let reconnection handle it
        }
      }}
      options={{
        // Enable automatic reconnection
        adaptiveStream: true,
        dynacast: true,
        // Connection options for persistence
        disconnectOnPageLeave: false, // Keep connection alive when page is hidden
        e2eeEnabled: false, // E2EE can cause connection issues, disable if not needed
        // Reconnection settings
        reconnectPolicy: {
          backoff: "exponential",
          maxReconnectAttempts: 10,
          reconnectAttemptTimeout: 5,
        },
      }}
    >
      <CallInterface
        patientName={patientName}
        patientId={patientId}
        onCallEnd={onCallEnd}
        onSummaryReceived={onSummaryReceived}
        onDiagnosisReceived={onDiagnosisReceived}
      />
    </LiveKitRoom>
  );
}
