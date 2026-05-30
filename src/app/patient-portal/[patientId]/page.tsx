"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef, useCallback } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useRoomContext,
  useParticipants,
} from "@livekit/components-react";

// Mock patient data - in production this would come from an API/database
// Supports both formats: "patient-001" style and "p1" style (from nurse dashboard)
const mockPatientData: Record<string, PatientData> = {
  "patient-001": {
    id: "patient-001",
    name: "Sarah Johnson",
    age: 45,
    gender: "Female",
    bloodType: "O+",
    allergies: ["Penicillin", "Peanuts"],
    conditions: ["Type 2 Diabetes", "Hypertension"],
    medications: [
      { name: "Metformin", dosage: "500mg", frequency: "Twice daily" },
      { name: "Lisinopril", dosage: "10mg", frequency: "Once daily" },
    ],
    vitals: {
      bp: "138/88",
      heartRate: 78,
      temperature: "98.6°F",
      weight: "165 lbs",
      lastUpdated: "2 hours ago",
    },
    upcomingAppointments: [
      { date: "Feb 5, 2026", time: "10:00 AM", doctor: "Dr. Smith", type: "Follow-up" },
      { date: "Feb 20, 2026", time: "2:30 PM", doctor: "Dr. Chen", type: "Lab Work" },
    ],
    recentVisits: [
      { date: "Jan 15, 2026", reason: "Annual Checkup", doctor: "Dr. Smith" },
      { date: "Dec 10, 2025", reason: "Flu symptoms", doctor: "Dr. Patel" },
    ],
  },
  "patient-002": {
    id: "patient-002",
    name: "Michael Chen",
    age: 62,
    gender: "Male",
    bloodType: "A+",
    allergies: ["Sulfa drugs"],
    conditions: ["Coronary Artery Disease", "High Cholesterol"],
    medications: [
      { name: "Atorvastatin", dosage: "40mg", frequency: "Once daily" },
      { name: "Aspirin", dosage: "81mg", frequency: "Once daily" },
    ],
    vitals: {
      bp: "145/92",
      heartRate: 82,
      temperature: "98.4°F",
      weight: "195 lbs",
      lastUpdated: "1 hour ago",
    },
    upcomingAppointments: [
      { date: "Feb 8, 2026", time: "9:00 AM", doctor: "Dr. Williams", type: "Cardiology" },
    ],
    recentVisits: [
      { date: "Jan 20, 2026", reason: "Chest pain evaluation", doctor: "Dr. Williams" },
    ],
  },
  // Matching patients from nurse dashboard (p1, p2, p3, p4)
  "p1": {
    id: "p1",
    name: "Patient A",
    age: 54,
    gender: "Male",
    bloodType: "A+",
    allergies: ["Penicillin"],
    conditions: ["Hypertension"],
    medications: [
      { name: "Lisinopril", dosage: "10mg", frequency: "Once daily" },
      { name: "Aspirin", dosage: "81mg", frequency: "Once daily" },
    ],
    vitals: {
      bp: "138/85",
      heartRate: 98,
      temperature: "98.6°F",
      weight: "180 lbs",
      lastUpdated: "1 hour ago",
    },
    upcomingAppointments: [
      { date: "Feb 10, 2026", time: "11:00 AM", doctor: "Dr. Smith", type: "Follow-up" },
    ],
    recentVisits: [
      { date: "Dec 15, 2025", reason: "Blood pressure check", doctor: "Dr. Smith" },
    ],
  },
  "p2": {
    id: "p2",
    name: "Patient B",
    age: 47,
    gender: "Female",
    bloodType: "B+",
    allergies: [],
    conditions: ["Type 2 Diabetes"],
    medications: [
      { name: "Metformin", dosage: "500mg", frequency: "Twice daily" },
      { name: "Glipizide", dosage: "5mg", frequency: "Once daily" },
    ],
    vitals: {
      bp: "128/82",
      heartRate: 88,
      temperature: "98.4°F",
      weight: "165 lbs",
      lastUpdated: "30 mins ago",
    },
    upcomingAppointments: [
      { date: "Feb 12, 2026", time: "2:00 PM", doctor: "Dr. Patel", type: "Diabetes Management" },
    ],
    recentVisits: [
      { date: "Jan 10, 2026", reason: "A1C check", doctor: "Dr. Patel" },
    ],
  },
  "p3": {
    id: "p3",
    name: "Patient C",
    age: 62,
    gender: "Male",
    bloodType: "O-",
    allergies: ["Sulfa drugs", "Ibuprofen"],
    conditions: ["Hypertension", "Diabetes"],
    medications: [
      { name: "Amlodipine", dosage: "5mg", frequency: "Once daily" },
      { name: "Metformin", dosage: "1000mg", frequency: "Twice daily" },
      { name: "Insulin Glargine", dosage: "20 units", frequency: "At bedtime" },
    ],
    vitals: {
      bp: "170/95",
      heartRate: 130,
      temperature: "99.1°F",
      weight: "210 lbs",
      lastUpdated: "15 mins ago",
    },
    upcomingAppointments: [
      { date: "Feb 3, 2026", time: "9:00 AM", doctor: "Dr. Chen", type: "Urgent Follow-up" },
    ],
    recentVisits: [
      { date: "Jan 20, 2026", reason: "Chest pain (ruled out MI)", doctor: "Dr. Williams" },
    ],
  },
  "p4": {
    id: "p4",
    name: "Patient D",
    age: 39,
    gender: "Female",
    bloodType: "AB+",
    allergies: ["Dust", "Pollen", "Cat dander"],
    conditions: ["Asthma"],
    medications: [
      { name: "Albuterol inhaler", dosage: "As needed", frequency: "PRN" },
      { name: "Fluticasone inhaler", dosage: "110mcg", frequency: "Twice daily" },
    ],
    vitals: {
      bp: "120/78",
      heartRate: 88,
      temperature: "98.6°F",
      weight: "145 lbs",
      lastUpdated: "3 hours ago",
    },
    upcomingAppointments: [
      { date: "Mar 1, 2026", time: "10:30 AM", doctor: "Dr. Patel", type: "Asthma Review" },
    ],
    recentVisits: [
      { date: "Nov 28, 2025", reason: "Annual asthma check", doctor: "Dr. Patel" },
    ],
  },
};

interface PatientData {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  allergies: string[];
  conditions: string[];
  medications: { name: string; dosage: string; frequency: string }[];
  vitals: {
    bp: string;
    heartRate: number;
    temperature: string;
    weight: string;
    lastUpdated: string;
  };
  upcomingAppointments: { date: string; time: string; doctor: string; type: string }[];
  recentVisits: { date: string; reason: string; doctor: string }[];
}

// Incoming call component
function IncomingCallOverlay({ 
  callerName, 
  onAccept, 
  onDecline 
}: { 
  callerName: string;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const [ringCount, setRingCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create ringtone
    const playRingtone = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
    };

    const interval = setInterval(() => {
      setRingCount((c) => c + 1);
      playRingtone();
    }, 2000);

    playRingtone();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      {/* Ringtone audio */}
      <audio ref={audioRef} preload="auto">
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdH2Onp6jnZiTj4qGg4B+fX19fn+BhIiMkZWYm52dnZ2bmZeTj4uHhIJ/fn19fn+Bg4aKjpKVmJudnp6enJqXlJCMiIWCgH5+fX5/gYSHi4+SlpmdoKGhoJ6bmJSQjImFgoB+fX1+f4GEh4uPk5eaoKOkpKOgnpqWko6KhoOAfn19fn+BhIiMkJSYnKCjpKSjoJ2ZlZGNiYaCgH5+fX5/gYSHi4+TmJygoqSkpKKfnJiUkIyIhYKAfn59fn+Bg4eKjpKWmp6ho6SkpKGenJiUkIyJhYKAfn19fn+BhIeKjpKWmp6ho6SkpKGenJiUkI2JhYKAfn19foCBhIeKjpKWmp2goqOjoqCdmZWSjoqHhIB+fX1+f4GEh4qOkpWZnaCioqKhnp2ZlpKOioeDgH9+fn9/gYOGiY2QlJebnqChoaGfnZqXk4+LiIWCgH9+fn9/gYOGiY2QlJebnqChoaGfnZqXk4+LiIWCgH9+fn+AgYOGiY2QlJebnqChoaGfnZqXk4+LiIWCgH9+fn+AgYOGiY2QlJebnqChoaGfnZqXk4+LiIWCgH9+fn+A" type="audio/wav" />
      </audio>

      <div className="relative">
        {/* Animated rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-64 w-64 animate-ping rounded-full bg-emerald-500/20" style={{ animationDuration: "2s" }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-48 w-48 animate-ping rounded-full bg-emerald-500/30" style={{ animationDuration: "2s", animationDelay: "0.3s" }} />
        </div>

        {/* Call card */}
        <div className="relative z-10 rounded-3xl bg-slate-900 p-8 text-center shadow-2xl border border-slate-700">
          {/* Caller avatar */}
          <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
            <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          {/* Caller info */}
          <h2 className="text-2xl font-bold text-white mb-1">{callerName}</h2>
          <p className="text-emerald-400 text-sm mb-1">Healthcare Provider</p>
          <p className="text-white/60 text-sm mb-8">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Incoming video call...
            </span>
          </p>

          {/* Action buttons */}
          <div className="flex items-center justify-center gap-6">
            {/* Decline button */}
            <button
              onClick={onDecline}
              className="group flex flex-col items-center gap-2"
            >
              <div className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/40 hover:bg-red-600 transition-all">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <span className="text-sm text-white/70">Decline</span>
            </button>

            {/* Accept button */}
            <button
              onClick={onAccept}
              className="group flex flex-col items-center gap-2"
            >
              <div className="h-16 w-16 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40 hover:bg-emerald-600 transition-all animate-pulse">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="text-sm text-white/70">Accept</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Active call UI component
function ActiveCallUI({ 
  patientId, 
  onDisconnect 
}: { 
  patientId: string;
  onDisconnect: () => void;
}) {
  const room = useRoomContext();
  const participants = useParticipants();
  const [callStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [aiIsSpeaking, setAiIsSpeaking] = useState(false);
  const [isNurseMode, setIsNurseMode] = useState(false);

  // Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - callStartTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [callStartTime]);

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;

  // Find participants
  const aiParticipant = participants.find((p) => {
    const identity = p.identity?.toLowerCase() || "";
    return identity.includes("agent") || identity.includes("ai");
  });

  const nurseParticipant = participants.find((p) => 
    p.identity?.toLowerCase().includes("nurse")
  );

  // Auto-disconnect when nurse leaves
  const hadNurseRef = useRef(false);
  useEffect(() => {
    // Track if we ever had a nurse connected
    if (nurseParticipant) {
      hadNurseRef.current = true;
    }
    // If we had a nurse but now they're gone, end the call
    if (hadNurseRef.current && !nurseParticipant) {
      console.log("[Patient] Nurse disconnected - ending call automatically");
      setTimeout(() => {
        room.disconnect();
        onDisconnect();
      }, 1000); // Small delay to allow for reconnection attempts
    }
  }, [nurseParticipant, room, onDisconnect]);

  // Also listen for room disconnect event
  useEffect(() => {
    const handleDisconnected = () => {
      console.log("[Patient] Room disconnected - ending call");
      onDisconnect();
    };
    room.on("disconnected", handleDisconnected);
    return () => { room.off("disconnected", handleDisconnected); };
  }, [room, onDisconnect]);

  // Track AI speaking
  useEffect(() => {
    if (!aiParticipant) return;
    const handleSpeaking = (speaking: boolean) => setAiIsSpeaking(speaking);
    aiParticipant.on("isSpeakingChanged", handleSpeaking);
    return () => { aiParticipant.off("isSpeakingChanged", handleSpeaking); };
  }, [aiParticipant]);

  // Start audio and mic
  useEffect(() => {
    const startAudio = async () => {
      try {
        await room.startAudio();
        await room.localParticipant.setMicrophoneEnabled(true);
      } catch (e) {
        console.error("Error starting audio:", e);
      }
    };
    startAudio();
  }, [room]);

  const handleMuteToggle = async () => {
    await room.localParticipant.setMicrophoneEnabled(isMuted);
    setIsMuted(!isMuted);
  };

  const handleEndCall = () => {
    room.disconnect();
    onDisconnect();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950">
      {/* Background gradient */}
      <div className={`absolute inset-0 transition-all duration-700 ${
        isNurseMode 
          ? "bg-gradient-to-br from-amber-900/30 via-slate-900 to-orange-900/20"
          : aiIsSpeaking
            ? "bg-gradient-to-br from-emerald-900/30 via-slate-900 to-teal-900/20"
            : "bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900"
      }`} />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 bg-black/40">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="text-xs text-emerald-400">Encrypted</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-white">
            {mins.toString().padStart(2, "0")}:{secs.toString().padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Main content - Participant Windows */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        {/* Status indicator */}
        <div className={`flex items-center gap-2 px-5 py-2.5 rounded-full mb-8 ${
          aiIsSpeaking 
            ? "bg-emerald-500/20 border border-emerald-500/30" 
            : "bg-white/10 border border-white/20"
        }`}>
          <span className={`h-2.5 w-2.5 rounded-full ${
            aiIsSpeaking ? "bg-emerald-400 animate-pulse" : "bg-white/50"
          }`} />
          <p className={`text-sm font-medium ${
            aiIsSpeaking ? "text-emerald-300" : "text-white/70"
          }`}>
            {aiIsSpeaking ? "AI is speaking..." : "Listening to you..."}
          </p>
        </div>

        {/* Participant Windows Grid */}
        <div className="grid grid-cols-3 gap-6 w-full max-w-3xl mb-8">
          {/* You (Patient) Window */}
          <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-sky-500/50 ring-2 ring-sky-500/20 p-6 flex flex-col items-center">
            <div className="relative mb-4">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center shadow-xl shadow-sky-500/20">
                <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              {/* Mic/Status indicator */}
              <div className={`absolute -bottom-1 -right-1 h-7 w-7 rounded-full flex items-center justify-center ${
                isMuted ? "bg-red-500" : "bg-emerald-500"
              }`}>
                {isMuted ? (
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
            <p className="text-xs text-sky-400 mb-2">Patient</p>
            {/* Connection status badge */}
            <div className="px-3 py-1 rounded-full text-xs mb-1 bg-emerald-500/20 text-emerald-300">
              ● Connected
            </div>
            {/* Mic status */}
            <div className={`px-2 py-0.5 rounded text-[10px] ${
              isMuted ? "bg-red-500/20 text-red-300" : "bg-sky-500/20 text-sky-300"
            }`}>
              {isMuted ? "Mic Off" : "Mic On"}
            </div>
          </div>

          {/* Nurse Window */}
          <div className={`bg-slate-800/60 backdrop-blur-sm rounded-2xl border p-6 flex flex-col items-center ${
            nurseParticipant 
              ? (isNurseMode ? "border-amber-500/50 ring-2 ring-amber-500/20" : "border-amber-500/30")
              : "border-slate-700/50 opacity-60"
          }`}>
            <div className="relative mb-4">
              <div className={`h-24 w-24 rounded-full flex items-center justify-center shadow-xl ${
                nurseParticipant 
                  ? "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/20" 
                  : "bg-gradient-to-br from-slate-500 to-slate-600 shadow-slate-500/20"
              }`}>
                <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              {/* Connection status indicator */}
              <div className={`absolute -bottom-1 -right-1 h-7 w-7 rounded-full flex items-center justify-center ${
                nurseParticipant ? "bg-emerald-500" : "bg-slate-500"
              }`}>
                {nurseParticipant ? (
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
            <p className="text-base font-semibold text-white">Nurse</p>
            <p className="text-xs text-amber-400 mb-2">Healthcare Provider</p>
            {/* Connection status badge */}
            <div className={`px-3 py-1 rounded-full text-xs mb-1 ${
              nurseParticipant 
                ? "bg-emerald-500/20 text-emerald-300" 
                : "bg-amber-500/20 text-amber-300"
            }`}>
              {nurseParticipant ? "● Connected" : "○ Waiting..."}
            </div>
            {/* Mode status */}
            {nurseParticipant && (
              <div className={`px-2 py-0.5 rounded text-[10px] ${
                isNurseMode 
                  ? "bg-amber-500/20 text-amber-300" 
                  : "bg-slate-600/50 text-slate-400"
              }`}>
                {isNurseMode ? "Active" : "Observing"}
              </div>
            )}
          </div>

          {/* AI Assistant Window */}
          <div className={`bg-slate-800/60 backdrop-blur-sm rounded-2xl border p-6 flex flex-col items-center ${
            aiParticipant
              ? (!isNurseMode ? "border-emerald-500/50 ring-2 ring-emerald-500/20" : "border-emerald-500/30")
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
                  ? (aiIsSpeaking ? "bg-emerald-500 animate-pulse" : "bg-emerald-500")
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
                aiIsSpeaking
                  ? "bg-emerald-500/20 text-emerald-300" 
                  : "bg-slate-600/50 text-slate-400"
              }`}>
                {aiIsSpeaking ? "Speaking" : "Listening"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="relative z-10 px-6 py-8 bg-gradient-to-t from-black to-transparent">
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={handleMuteToggle}
            className={`h-14 w-14 rounded-full flex items-center justify-center transition-all ${
              isMuted ? "bg-red-500 shadow-lg shadow-red-500/40" : "bg-white/10 hover:bg-white/20"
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
          </button>

          <button
            onClick={handleEndCall}
            className="h-14 w-28 rounded-full bg-red-500 flex items-center justify-center gap-2 hover:bg-red-600 transition-all shadow-lg shadow-red-500/40"
          >
            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z" />
            </svg>
            <span className="text-sm font-medium text-white">End</span>
          </button>
        </div>
      </div>

      <RoomAudioRenderer />
    </div>
  );
}

// Main Patient Portal Component
export default function PatientPortalPage() {
  const params = useParams<{ patientId: string }>();
  const router = useRouter();
  const [patient, setPatient] = useState<PatientData | null>(null);
  const [incomingCall, setIncomingCall] = useState<{ roomName: string; callerName: string } | null>(null);
  const [activeCall, setActiveCall] = useState<{ token: string; url: string; roomName: string } | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "vitals" | "medications" | "appointments">("overview");
  const pollingRef = useRef<NodeJS.Timeout | null>(null);

  // Load patient data
  useEffect(() => {
    const patientData = mockPatientData[params.patientId];
    if (patientData) {
      setPatient(patientData);
    }
  }, [params.patientId]);

  // Poll for incoming calls
  const checkForIncomingCall = useCallback(async () => {
    try {
      const res = await fetch(`/api/patient-call-status?patientId=${params.patientId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.hasIncomingCall && !incomingCall && !activeCall) {
          setIncomingCall({
            roomName: data.roomName,
            callerName: data.callerName || "Healthcare Provider",
          });
        }
      }
    } catch (e) {
      // Silently fail - will retry on next poll
    }
  }, [params.patientId, incomingCall, activeCall]);

  useEffect(() => {
    // Start polling for incoming calls
    pollingRef.current = setInterval(checkForIncomingCall, 3000);
    checkForIncomingCall(); // Initial check

    return () => {
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
      }
    };
  }, [checkForIncomingCall]);

  const handleAcceptCall = async () => {
    if (!incomingCall) return;

    try {
      const res = await fetch("/api/livekit-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomName: incomingCall.roomName,
          identity: `patient-${params.patientId}`, // Prefix with "patient-" so agent recognizes it
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setActiveCall({
          token: data.token,
          url: data.url || process.env.NEXT_PUBLIC_LIVEKIT_URL || "",
          roomName: incomingCall.roomName,
        });
        setIncomingCall(null);
      }
    } catch (e) {
      console.error("Error accepting call:", e);
    }
  };

  const handleDeclineCall = async () => {
    // Optionally notify the nurse that call was declined
    setIncomingCall(null);
  };

  const handleCallEnded = () => {
    setActiveCall(null);
  };

  if (!patient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 mx-auto mb-4 rounded-full bg-slate-200 animate-pulse" />
          <p className="text-slate-500">Loading patient portal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-sky-50">
      {/* Incoming Call Overlay */}
      {incomingCall && (
        <IncomingCallOverlay
          callerName={incomingCall.callerName}
          onAccept={handleAcceptCall}
          onDecline={handleDeclineCall}
        />
      )}

      {/* Active Call */}
      {activeCall && (
        <LiveKitRoom
          token={activeCall.token}
          serverUrl={activeCall.url}
          connect={true}
          audio={true}
          video={false}
        >
          <ActiveCallUI patientId={params.patientId} onDisconnect={handleCallEnded} />
        </LiveKitRoom>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                {patient.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Welcome, {patient.name.split(" ")[0]}</h1>
                <p className="text-sm text-slate-500">Patient Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Call status indicator */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-emerald-50 border border-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-sm text-emerald-700">Online</span>
              </div>
              {/* Notifications */}
              <button className="relative p-2 rounded-full hover:bg-slate-100">
                <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-lg transition-all group">
            <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
              <svg className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-700">Request Call</span>
          </button>

          <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-lg transition-all group">
            <div className="h-12 w-12 rounded-full bg-sky-100 flex items-center justify-center group-hover:bg-sky-200 transition-colors">
              <svg className="h-6 w-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-700">Appointments</span>
          </button>

          <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-slate-200 hover:border-violet-300 hover:shadow-lg transition-all group">
            <div className="h-12 w-12 rounded-full bg-violet-100 flex items-center justify-center group-hover:bg-violet-200 transition-colors">
              <svg className="h-6 w-6 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-700">Medical Records</span>
          </button>

          <button className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all group">
            <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
              <svg className="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-700">Help</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: "overview", label: "Overview" },
            { id: "vitals", label: "Vitals" },
            { id: "medications", label: "Medications" },
            { id: "appointments", label: "Appointments" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-sky-500 text-white shadow-lg shadow-sky-500/30"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Patient Info Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Personal Information</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Age</p>
                  <p className="font-medium text-slate-900">{patient.age} years</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Gender</p>
                  <p className="font-medium text-slate-900">{patient.gender}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Blood Type</p>
                  <p className="font-medium text-slate-900">{patient.bloodType}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Patient ID</p>
                  <p className="font-medium text-slate-900">{patient.id}</p>
                </div>
              </div>
            </div>

            {/* Vitals Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-900">Current Vitals</h2>
                <span className="text-xs text-slate-500">Updated {patient.vitals.lastUpdated}</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className="text-xs text-red-600 font-medium">Blood Pressure</span>
                  </div>
                  <p className="text-2xl font-bold text-red-700">{patient.vitals.bp}</p>
                  <p className="text-xs text-red-500">mmHg</p>
                </div>
                <div className="p-4 rounded-xl bg-pink-50 border border-pink-100">
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="h-5 w-5 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-xs text-pink-600 font-medium">Heart Rate</span>
                  </div>
                  <p className="text-2xl font-bold text-pink-700">{patient.vitals.heartRate}</p>
                  <p className="text-xs text-pink-500">BPM</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                    </svg>
                    <span className="text-xs text-amber-600 font-medium">Temperature</span>
                  </div>
                  <p className="text-2xl font-bold text-amber-700">{patient.vitals.temperature}</p>
                  <p className="text-xs text-amber-500">Fahrenheit</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                    <span className="text-xs text-emerald-600 font-medium">Weight</span>
                  </div>
                  <p className="text-2xl font-bold text-emerald-700">{patient.vitals.weight}</p>
                  <p className="text-xs text-emerald-500">Pounds</p>
                </div>
              </div>
            </div>

            {/* Conditions & Allergies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Medical Conditions</h2>
                <div className="space-y-2">
                  {patient.conditions.map((condition, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50">
                      <span className="h-2 w-2 rounded-full bg-sky-500" />
                      <span className="text-sm text-slate-700">{condition}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Allergies</h2>
                <div className="space-y-2">
                  {patient.allergies.map((allergy, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-red-50">
                      <svg className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span className="text-sm text-red-700">{allergy}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Medications */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Current Medications</h2>
              <div className="space-y-3">
                {patient.medications.map((med, i) => (
                  <div key={i} className="p-3 rounded-xl bg-violet-50 border border-violet-100">
                    <p className="font-medium text-violet-900">{med.name}</p>
                    <p className="text-sm text-violet-600">{med.dosage} • {med.frequency}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Upcoming Appointments</h2>
              <div className="space-y-3">
                {patient.upcomingAppointments.map((apt, i) => (
                  <div key={i} className="p-3 rounded-xl bg-sky-50 border border-sky-100">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-sky-900">{apt.type}</p>
                      <span className="text-xs text-sky-600 bg-sky-100 px-2 py-0.5 rounded-full">{apt.time}</span>
                    </div>
                    <p className="text-sm text-sky-600">{apt.doctor}</p>
                    <p className="text-xs text-sky-500">{apt.date}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Visits */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Visits</h2>
              <div className="space-y-3">
                {patient.recentVisits.map((visit, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="font-medium text-slate-900">{visit.reason}</p>
                    <p className="text-sm text-slate-600">{visit.doctor}</p>
                    <p className="text-xs text-slate-500">{visit.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
