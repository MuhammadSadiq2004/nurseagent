"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePatientStore } from "@/store/patientStore";
import type { PatientWithSeverity } from "@/lib/patients";

function severityColor(status: PatientWithSeverity["overallStatus"]) {
  switch (status) {
    case "red":
      return "bg-red-100 text-red-800 border-red-300";
    case "yellow":
      return "bg-amber-100 text-amber-800 border-amber-300";
    case "green":
    default:
      return "bg-emerald-100 text-emerald-800 border-emerald-300";
  }
}

// Dynamic row background colors based on severity
function rowSeverityStyles(status: PatientWithSeverity["overallStatus"]) {
  switch (status) {
    case "red":
      return {
        background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 50%, #fecaca 100%)",
        borderColor: "#f87171",
        shadowColor: "rgba(239, 68, 68, 0.3)",
      };
    case "yellow":
      return {
        background: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 50%, #fde68a 100%)",
        borderColor: "#fbbf24",
        shadowColor: "rgba(245, 158, 11, 0.3)",
      };
    case "green":
    default:
      return {
        background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #a7f3d0 100%)",
        borderColor: "#34d399",
        shadowColor: "rgba(16, 185, 129, 0.3)",
      };
  }
}

function SeverityBadge({ patient }: { patient: PatientWithSeverity }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-all duration-500 ${severityColor(
        patient.overallStatus
      )}`}
    >
      {patient.overallStatus.toUpperCase()}
    </span>
  );
}

function PatientRow({ patient }: { patient: PatientWithSeverity }) {
  const [isUpdated, setIsUpdated] = useState(false);
  const styles = rowSeverityStyles(patient.overallStatus);
  
  // Flash effect when vitals change
  useEffect(() => {
    setIsUpdated(true);
    const timer = setTimeout(() => setIsUpdated(false), 800);
    return () => clearTimeout(timer);
  }, [patient.vitals.bp, patient.vitals.sugar, patient.vitals.heartRate, patient.vitals.spo2]);

  const isPulsing = patient.overallStatus === "red";

  return (
    <Link
      href={`/patients/${patient.id}`}
      className={`group relative flex items-center justify-between rounded-xl border-2 px-4 py-3 shadow-lg transition-all duration-500 ease-in-out hover:-translate-y-1 hover:shadow-xl ${
        isPulsing ? "animate-pulse-soft" : ""
      } ${isUpdated ? "scale-[1.02]" : "scale-100"}`}
      style={{
        background: styles.background,
        borderColor: styles.borderColor,
        boxShadow: `0 4px 15px ${styles.shadowColor}, 0 2px 4px rgba(0,0,0,0.1)`,
      }}
    >
      {/* Animated glow effect for critical patients */}
      {isPulsing && (
        <div
          className="absolute inset-0 -z-10 animate-ping-slow rounded-xl opacity-30"
          style={{ background: styles.background }}
        />
      )}
      
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-slate-900 transition-colors duration-300">
            {patient.name}
          </p>
          <span className="text-xs text-slate-500">Age {patient.age}</span>
        </div>
        <p className="text-xs text-slate-500">
          Conditions: {patient.conditions.join(", ")}
        </p>
        <div className="mt-1 flex flex-wrap gap-3 text-[11px] font-medium">
          <span className={`transition-all duration-300 ${isUpdated ? "text-slate-900" : "text-slate-600"}`}>
            BP: <span className="font-bold">{patient.vitals.bp}</span>
          </span>
          <span className={`transition-all duration-300 ${isUpdated ? "text-slate-900" : "text-slate-600"}`}>
            Blood Sugar: <span className="font-bold">{patient.vitals.sugar}</span>
          </span>
          <span className={`transition-all duration-300 ${isUpdated ? "text-slate-900" : "text-slate-600"}`}>
            HR: <span className="font-bold">{patient.vitals.heartRate}</span>
          </span>
          <span className={`transition-all duration-300 ${isUpdated ? "text-slate-900" : "text-slate-600"}`}>
            SpO₂: <span className="font-bold">{patient.vitals.spo2}%</span>
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <SeverityBadge patient={patient} />
        <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500 transition-all duration-300">
          Score <span className={`font-bold ${isUpdated ? "text-slate-800" : ""}`}>{patient.severityScore.toFixed(2)}</span>
        </p>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const sortedPatients = usePatientStore((s) => s.sortedPatients);
  const patients = usePatientStore((s) => s.patients);
  const updateVitals = usePatientStore((s) => s.updateVitals);

  // Mock realtime updates every 3 seconds for more visible changes
  useEffect(() => {
    const interval = setInterval(() => {
      const randomPatient =
        patients[Math.floor(Math.random() * patients.length)];
      if (!randomPatient) return;

      updateVitals(randomPatient.id, (v) => {
        // Larger random drift for more visible severity changes
        const jitter = (value: number, range: number) =>
          Math.max(
            0,
            Math.round(
              value +
                (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * range)
            )
          );

        // Occasionally make dramatic changes to trigger severity transitions
        const dramaticChange = Math.random() > 0.7;
        
        return {
          ...v,
          bp: dramaticChange 
            ? jitter(v.bp, 25) // Larger change to potentially cross thresholds
            : jitter(v.bp, 8),
          sugar: dramaticChange
            ? jitter(v.sugar, 40)
            : jitter(v.sugar, 15),
          heartRate: dramaticChange
            ? jitter(v.heartRate, 20)
            : jitter(v.heartRate, 8),
          spo2: Math.min(100, Math.max(80, v.spo2 + (Math.random() > 0.5 ? 1 : -1) * (dramaticChange ? 3 : 1))),
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [patients, updateVitals]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Nurse Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Real-time patient triage. Highest severity patients are shown on
              top.
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Phase 1 – Monitoring Only
          </span>
        </header>

        <section className="space-y-3">
          {sortedPatients.map((p) => (
            <PatientRow key={p.id} patient={p} />
          ))}
        </section>
      </div>
    </div>
  );
}


