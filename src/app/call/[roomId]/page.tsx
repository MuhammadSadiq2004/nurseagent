"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useRoomContext,
  useParticipants,
  useDataChannel,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import type { Participant } from "livekit-client";

// Audio wave animation component
function AudioWaveform({ isActive, color = "emerald" }: { isActive: boolean; color?: string }) {
  const colorClass = color === "amber" ? "bg-amber-400/80" : "bg-emerald-400/80";
  return (
    <div className="flex items-center justify-center gap-1 h-8">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1 rounded-full ${colorClass} transition-all duration-150 ${
            isActive ? "animate-pulse" : ""
          }`}
          style={{
            height: isActive ? `${12 + Math.random() * 20}px` : "4px",
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${0.3 + Math.random() * 0.2}s`,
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
    <span className="font-mono text-lg text-white/70">
      {mins.toString().padStart(2, "0")}:{secs.toString().padStart(2, "0")}
    </span>
  );
}

function PatientCallUI({ onDisconnect }: { onDisconnect: () => void }) {
  const room = useRoomContext();
  const participants = useParticipants();
  const [callStartTime] = useState(Date.now());
  const [aiIsSpeaking, setAiIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isNurseMode, setIsNurseMode] = useState(false); // Track if nurse took over
  const [audioStarted, setAudioStarted] = useState(false);
  const disconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Find AI participant
  const aiParticipant = participants.find(
    (p) => {
      const identity = p.identity?.toLowerCase() || "";
      return (
        identity.includes("agent") ||
        identity.includes("ai") ||
        (!identity.startsWith("patient") && !identity.startsWith("nurse") && identity !== "")
      );
    }
  ) as Participant | undefined;

  // Find nurse participant
  const nurseParticipant = participants.find(
    (p) => p.identity?.toLowerCase().includes("nurse")
  ) as Participant | undefined;

  // Track AI speaking state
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

  // Listen for end_call message from nurse
  const { message: dataMessage } = useDataChannel("lk-chat");

  useEffect(() => {
    if (!dataMessage) return;

    try {
      const text = new TextDecoder().decode(dataMessage.payload);
      const msg = JSON.parse(text);

      // When nurse sends end_call, disconnect patient automatically
      if (msg.type === "end_call" && msg.role === "nurse") {
        console.log("[PatientCall] Received end_call from nurse - disconnecting");
        // Small delay to allow final messages to be processed
        disconnectTimeoutRef.current = setTimeout(() => {
          room.disconnect();
          onDisconnect();
        }, 1500);
      }

      // Track if nurse took over (to show different status)
      if (msg.type === "ai_control" && msg.role === "nurse") {
        setIsNurseMode(msg.paused === true);
      }
    } catch {
      // Ignore parse errors
    }
  }, [dataMessage, room, onDisconnect]);

  // Auto-disconnect if all other participants leave (nurse + agent)
  useEffect(() => {
    // Only auto-disconnect if we were connected and now alone
    const otherParticipants = participants.filter(
      (p) => !p.identity?.toLowerCase().startsWith("patient")
    );

    // If no other participants after initial connection, start disconnect timer
    if (otherParticipants.length === 0 && callStartTime < Date.now() - 5000) {
      console.log("[PatientCall] All other participants left - disconnecting in 3s");
      disconnectTimeoutRef.current = setTimeout(() => {
        room.disconnect();
        onDisconnect();
      }, 3000);
    }

    return () => {
      if (disconnectTimeoutRef.current) {
        clearTimeout(disconnectTimeoutRef.current);
      }
    };
  }, [participants, room, onDisconnect, callStartTime]);

  // Start audio after user interaction (required by browser autoplay policy)
  const handleStartAudio = async () => {
    try {
      await room.startAudio();
      setAudioStarted(true);
      console.log("[PatientCall] Audio started successfully");
      
      // Ensure microphone is enabled
      const localParticipant = room.localParticipant;
      if (localParticipant) {
        await localParticipant.setMicrophoneEnabled(true);
        setIsMuted(false);
        console.log("[PatientCall] Microphone enabled");
        
        // Verify microphone is actually enabled
        const micPub = localParticipant.getTrackPublication(Track.Source.Microphone);
        if (micPub) {
          console.log(`[PatientCall] Mic track status: muted=${micPub.isMuted}, enabled=${localParticipant.isMicrophoneEnabled}`);
          if (micPub.isMuted) {
            await micPub.unmute();
            console.log("[PatientCall] Unmuted microphone track");
          }
        }
      }
    } catch (error) {
      console.error("[PatientCall] Error starting audio:", error);
    }
  };
  
  // Auto-start audio when room connects (if browser allows)
  useEffect(() => {
    if (!room || audioStarted) return;
    
    const tryAutoStart = async () => {
      try {
        await room.startAudio();
        const localParticipant = room.localParticipant;
        if (localParticipant) {
          await localParticipant.setMicrophoneEnabled(true);
          setIsMuted(false);
          setAudioStarted(true);
          console.log("[PatientCall] Auto-started audio and microphone");
        }
      } catch (error) {
        // Browser autoplay policy may prevent this - user will need to click button
        console.log("[PatientCall] Auto-start failed (user interaction required):", error);
      }
    };
    
    // Try after a short delay
    const timeout = setTimeout(tryAutoStart, 500);
    return () => clearTimeout(timeout);
  }, [room, audioStarted]);

  const handleMuteToggle = async () => {
    const localParticipant = room.localParticipant;
    if (localParticipant) {
      await localParticipant.setMicrophoneEnabled(isMuted);
      setIsMuted(!isMuted);
    }
  };

  const handleEndCall = () => {
    room.disconnect();
    onDisconnect();
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-slate-950">
      {/* Main Video/Avatar Area - Full Screen */}
      <div className="flex-1 relative overflow-hidden">
        {/* Background gradient based on who's speaking */}
        <div className={`absolute inset-0 transition-all duration-700 ${
          isNurseMode 
            ? "bg-gradient-to-br from-amber-900/30 via-slate-900 to-orange-900/20"
            : aiIsSpeaking
              ? "bg-gradient-to-br from-emerald-900/30 via-slate-900 to-teal-900/20"
              : "bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900"
        }`} />

        {/* Main Speaker Display - Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Main avatar - whoever is speaking */}
            <div className={`relative h-56 w-56 md:h-72 md:w-72 rounded-full transition-all duration-500 ${
              aiIsSpeaking || isNurseMode ? "scale-105" : "scale-100"
            }`}>
              {/* Animated ring for speaking */}
              {(aiIsSpeaking || isNurseMode) && (
                <>
                  <div className={`absolute -inset-4 rounded-full border-2 animate-ping opacity-30 ${
                    isNurseMode ? "border-amber-400" : "border-emerald-400"
                  }`} />
                  <div className={`absolute -inset-2 rounded-full border animate-pulse ${
                    isNurseMode ? "border-amber-400/50" : "border-emerald-400/50"
                  }`} />
                </>
              )}
              
              {/* Avatar container */}
              <div className={`h-full w-full rounded-full flex items-center justify-center shadow-2xl ${
                isNurseMode 
                  ? "bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 shadow-amber-500/30" 
                  : "bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 shadow-emerald-500/30"
              }`}>
                {isNurseMode ? (
                  // Nurse icon
                  <svg className="h-24 w-24 md:h-32 md:w-32 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  // AI icon
                  <svg className="h-24 w-24 md:h-32 md:w-32 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                )}
              </div>
            </div>

            {/* Speaker name and status below avatar */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-center w-64">
              <h2 className="text-2xl font-semibold text-white mb-2">
                {isNurseMode ? "Your Nurse" : "AI Healthcare Assistant"}
              </h2>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                isNurseMode 
                  ? "bg-amber-500/20 border border-amber-500/30" 
                  : "bg-emerald-500/20 border border-emerald-500/30"
              }`}>
                <span className={`h-2 w-2 rounded-full ${
                  (aiIsSpeaking && !isNurseMode) || isNurseMode ? "animate-pulse" : ""
                } ${isNurseMode ? "bg-amber-400" : "bg-emerald-400"}`} />
                <span className={`text-sm ${isNurseMode ? "text-amber-300" : "text-emerald-300"}`}>
                  {isNurseMode 
                    ? "Speaking with you" 
                    : aiIsSpeaking 
                      ? "Speaking..." 
                      : "Listening..."}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Bar - Overlaid */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30">
              <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-medium text-emerald-400">Encrypted • HIPAA Compliant</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <CallTimer startTime={callStartTime} />
          </div>
        </div>

        {/* Participant Tiles - Bottom Right */}
        <div className="absolute bottom-24 right-4 flex flex-col gap-3">
          {/* Your tile (Patient) */}
          <div className={`relative w-32 h-24 rounded-2xl overflow-hidden shadow-xl border-2 transition-all ${
            !isMuted ? "border-sky-500 ring-2 ring-sky-500/30" : "border-slate-700"
          }`}>
            <div className="absolute inset-0 bg-gradient-to-br from-sky-600 to-indigo-700" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center mb-1">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <p className="text-xs font-medium text-white">You</p>
            </div>
            {/* Mic indicator */}
            <div className={`absolute bottom-2 right-2 h-6 w-6 rounded-full flex items-center justify-center ${
              isMuted ? "bg-red-500" : "bg-emerald-500"
            }`}>
              {isMuted ? (
                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              ) : (
                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              )}
            </div>
            <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/40 text-[10px] text-white">
              Patient
            </div>
          </div>

          {/* AI Assistant tile */}
          <div className={`relative w-32 h-24 rounded-2xl overflow-hidden shadow-xl border-2 transition-all ${
            !isNurseMode && aiIsSpeaking ? "border-emerald-500 ring-2 ring-emerald-500/30" : 
            isNurseMode ? "border-slate-700 opacity-60" : "border-slate-700"
          }`}>
            <div className={`absolute inset-0 ${
              isNurseMode 
                ? "bg-gradient-to-br from-slate-700 to-slate-800" 
                : "bg-gradient-to-br from-emerald-600 to-teal-700"
            }`} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-1 ${
                isNurseMode ? "bg-slate-600" : "bg-white/20"
              }`}>
                <svg className={`h-6 w-6 ${isNurseMode ? "text-slate-400" : "text-white"}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </div>
              <p className={`text-xs font-medium ${isNurseMode ? "text-slate-400" : "text-white"}`}>AI Assistant</p>
              {!isNurseMode && aiIsSpeaking && (
                <div className="mt-1">
                  <AudioWaveform isActive={true} color="emerald" />
                </div>
              )}
            </div>
            <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] ${
              isNurseMode ? "bg-amber-500/50 text-amber-200" : "bg-emerald-500/50 text-emerald-200"
            }`}>
              {isNurseMode ? "Paused" : "Active"}
            </div>
          </div>

          {/* Nurse tile (if connected) */}
          {nurseParticipant && (
            <div className={`relative w-32 h-24 rounded-2xl overflow-hidden shadow-xl border-2 transition-all ${
              isNurseMode ? "border-amber-500 ring-2 ring-amber-500/30" : "border-slate-700"
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center mb-1">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-white">Nurse</p>
                {isNurseMode && (
                  <div className="mt-1">
                    <AudioWaveform isActive={true} color="amber" />
                  </div>
                )}
              </div>
              <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] ${
                isNurseMode ? "bg-emerald-500/50 text-emerald-200" : "bg-violet-500/50 text-violet-200"
              }`}>
                {isNurseMode ? "Speaking" : "Observing"}
              </div>
            </div>
          )}
        </div>

        {/* Start Audio Button Overlay */}
        {!audioStarted && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
            <div className="text-center">
              <button
                onClick={handleStartAudio}
                className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-2xl shadow-emerald-500/30"
              >
                <span className="flex items-center gap-3">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  Join Call
                </span>
                <span className="absolute inset-0 rounded-2xl border-2 border-emerald-400 animate-ping opacity-30" />
              </button>
              <p className="text-sm text-white/60 mt-4">
                Click to enable your microphone and join the conversation
              </p>
              <p className="text-xs text-amber-400 mt-2">
                ⚠️ Microphone required for the assistant to hear you
              </p>
            </div>
          </div>
        )}

        {/* Muted Warning Banner */}
        {audioStarted && isMuted && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/90 backdrop-blur shadow-lg">
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
              <span className="text-sm font-medium text-white">You&apos;re muted – Tap mic to speak</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls Bar */}
      <div className="relative z-30 px-6 py-6 bg-gradient-to-t from-black via-black/90 to-transparent">
        <div className="flex items-center justify-center gap-4">
          {/* Mute button */}
          <button
            type="button"
            onClick={handleMuteToggle}
            disabled={!audioStarted}
            className={`group relative h-14 w-14 rounded-full flex items-center justify-center transition-all ${
              !audioStarted
                ? "bg-slate-800 cursor-not-allowed opacity-50"
                : isMuted
                  ? "bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/40"
                  : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            {isMuted ? (
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            )}
            <span className={`absolute -bottom-6 text-[10px] ${isMuted ? "text-red-400" : "text-white/60"}`}>
              {isMuted ? "Unmute" : "Mute"}
            </span>
          </button>

          {/* End call button */}
          <button
            type="button"
            onClick={handleEndCall}
            className="group relative h-14 w-28 rounded-full bg-red-500 flex items-center justify-center gap-2 hover:bg-red-600 transition-all shadow-lg shadow-red-500/40"
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z" />
            </svg>
            <span className="text-sm font-medium text-white">End</span>
          </button>

          {/* Placeholder for symmetry */}
          <div className="h-14 w-14 rounded-full bg-slate-800/50 flex items-center justify-center">
            <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
      </div>

      <RoomAudioRenderer />
    </div>
  );
}

export default function PatientCallPage() {
  const params = useParams<{ roomId: string }>();
  const [token, setToken] = useState<string | null>(null);
  const [livekitUrl, setLivekitUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(true);
  const [callEnded, setCallEnded] = useState(false);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    async function fetchToken() {
      try {
        const res = await fetch("/api/livekit-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomName: `patient-${params.roomId}`,
            identity: `patient-${params.roomId}`,
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to connect");
        }

        const data = await res.json();
        setToken(data.token);
        setLivekitUrl(data.url || process.env.NEXT_PUBLIC_LIVEKIT_URL);
        setIsConnecting(false);
      } catch (err) {
        console.error("[PatientCall] Token error:", err);
        setError(err instanceof Error ? err.message : "Failed to connect");
        setIsConnecting(false);
      }
    }

    fetchToken();
  }, [params.roomId]);

  // Call ended screen
  if (callEnded) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-slate-900 px-6">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <svg
              className="h-10 w-10 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-white mb-3">
            Call Ended
          </h1>
          <p className="text-sm text-white/60 leading-relaxed">
            Thank you for speaking with us. The nurse will review the
            information you provided and follow up if needed.
          </p>
          <p className="mt-6 text-xs text-white/40">
            You may close this window now.
          </p>
        </div>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-slate-900 px-6">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-red-500/20 flex items-center justify-center">
            <svg
              className="h-8 w-8 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Connection Error
          </h2>
          <p className="text-sm text-white/60 mb-6">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Loading screen
  if (isConnecting || !token || !livekitUrl) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="mx-auto mb-6 h-24 w-24 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <svg
              className="h-12 w-12 text-emerald-400 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Connecting to Your Nurse...
          </h2>
          <p className="text-sm text-white/60">
            Please wait while we establish a secure connection
          </p>
          <div className="mt-8 flex items-center justify-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-bounce"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-bounce"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-bounce"
              style={{ animationDelay: "300ms" }}
            />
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
      audio={true}
      video={false}
      onDisconnected={() => setCallEnded(true)}
      options={{
        // Auto-enable microphone when connecting
        publishDefaults: {
          audioPreset: {
            maxBitrate: 32000,
          },
        },
      }}
    >
      <PatientCallUI onDisconnect={() => setCallEnded(true)} />
    </LiveKitRoom>
  );
}
