"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { usePatientStore, type SymptomSummary, type DifferentialDiagnosis } from "@/store/patientStore";
import type { PatientWithSeverity } from "@/lib/patients";
import { computeSeverity } from "@/lib/patients";
import dynamic from "next/dynamic";

// Dynamically import LiveKit component to avoid SSR issues
const LiveKitCall = dynamic(() => import("@/components/LiveKitCall"), {
  ssr: false,
  loading: () => (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
        <p className="text-xs font-semibold text-slate-800">Loading call UI...</p>
      </div>
    </div>
  ),
});

function usePatient() {
  const params = useParams<{ id: string }>();
  const patients = usePatientStore((s) => s.patients);
  const patient = patients.find((p) => p.id === params.id);
  return patient ? computeSeverity(patient) : null;
}

function vitalsHistory(patient: PatientWithSeverity) {
  const { vitals } = patient;
  return Array.from({ length: 10 }).map((_, idx) => {
    const factor = (10 - idx) / 10;
    return {
      label: `${(10 - idx) * 5} min ago`,
      bp: Math.round(vitals.bp * (0.9 + factor * 0.15)),
      sugar: Math.round(vitals.sugar * (0.9 + factor * 0.2)),
      heartRate: Math.round(vitals.heartRate * (0.9 + factor * 0.15)),
      spo2: Math.round(
        Math.min(100, Math.max(80, vitals.spo2 * (0.98 + factor * 0.04)))
      ),
    };
  });
}

type VitalsKey = "bp" | "sugar" | "heartRate" | "spo2";

interface VitalsPoint {
  label: string;
  bp: number;
  sugar: number;
  heartRate: number;
  spo2: number;
}

function VitalsGraph({
  label,
  dataKey,
  color,
  data,
}: {
  label: string;
  dataKey: VitalsKey;
  color: string;
  data: VitalsPoint[];
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">{label}</h3>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="label" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                fontSize: 11,
              }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function PatientDetailPage() {
  const patient = usePatient();
  const summaries = usePatientStore((s) => s.summaries);
  const diagnoses = usePatientStore((s) => s.diagnoses);
  const setSummaryForPatient = usePatientStore((s) => s.setSummaryForPatient);
  const setDiagnosisForPatient = usePatientStore((s) => s.setDiagnosisForPatient);
  const summary = patient ? summaries[patient.id] : null;
  const diagnosis = patient ? diagnoses[patient.id] : null;

  const [isInCall, setIsInCall] = useState(false);

  const history = useMemo(
    () => (patient ? vitalsHistory(patient) : []),
    [patient]
  );

  if (!patient) {
    notFound();
  }

  const handleCallEnd = () => {
    setIsInCall(false);
  };

  const handleSummaryReceived = (receivedSummary: SymptomSummary) => {
    setSummaryForPatient(patient.id, receivedSummary);
  };

  const handleDiagnosisReceived = (receivedDiagnosis: DifferentialDiagnosis) => {
    setDiagnosisForPatient(patient.id, receivedDiagnosis);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="text-xs font-medium text-sky-700 hover:text-sky-900"
          >
            ← Back to dashboard
          </Link>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Monitoring View
          </span>
        </div>

        <section className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              {patient.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Age {patient.age} •{" "}
              <span className="text-slate-500">
                {patient.conditions.join(", ")}
              </span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Current Severity
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {patient.overallStatus.toUpperCase()} ·{" "}
              <span className="text-slate-500">
                Score {patient.severityScore.toFixed(2)}
              </span>
            </p>
          </div>
        </section>

        <section className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-sm">
            <p className="text-slate-500">Blood Pressure</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {patient.vitals.bp}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-sm">
            <p className="text-slate-500">Blood Sugar</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {patient.vitals.sugar}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-sm">
            <p className="text-slate-500">Heart Rate</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {patient.vitals.heartRate}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-sm">
            <p className="text-slate-500">SpO₂</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {patient.vitals.spo2}%
            </p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <VitalsGraph
            label="Blood Pressure Trend"
            dataKey="bp"
            color="#0f766e"
            data={history}
          />
          <VitalsGraph
            label="Blood Sugar Trend"
            dataKey="sugar"
            color="#4f46e5"
            data={history}
          />
          <VitalsGraph
            label="Heart Rate Trend"
            dataKey="heartRate"
            color="#dc2626"
            data={history}
          />
          <VitalsGraph
            label="SpO₂ Trend"
            dataKey="spo2"
            color="#0284c7"
            data={history}
          />
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-[2fr,1fr]">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="mb-2 text-sm font-semibold text-slate-800">
              Alerts
            </h2>
            <ul className="space-y-1 text-xs text-slate-600">
              {patient.overallStatus === "red" ? (
                <>
                  <li>
                    • Critical vital(s) detected. Prioritize this patient.
                  </li>
                  <li>
                    • Consider immediate nurse outreach and escalation to MD.
                  </li>
                </>
              ) : patient.overallStatus === "yellow" ? (
                <>
                  <li>• Moderately elevated vitals. Monitor closely.</li>
                  <li>• Consider scheduling a follow-up call.</li>
                </>
              ) : (
                <>
                  <li>• All vitals within target ranges.</li>
                  <li>• No immediate action required.</li>
                </>
              )}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            {!isInCall ? (
              <button
                type="button"
                onClick={() => setIsInCall(true)}
                className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-3 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-sky-700"
              >
                <svg
                  className="mr-1.5 h-4 w-4"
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
                Call Patient (LiveKit + AI)
              </button>
            ) : (
              <LiveKitCall
                patientId={patient.id}
                patientName={patient.name}
                patientAge={patient.age}
                conditions={patient.conditions}
                vitals={patient.vitals}
                medicalHistory={patient.medicalHistory}
                onCallEnd={handleCallEnd}
                onSummaryReceived={handleSummaryReceived}
                onDiagnosisReceived={handleDiagnosisReceived}
              />
            )}

            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                AI Symptom Summary
              </p>
              {summary ? (
                <div className="mt-2 space-y-1 text-xs text-slate-700">
                  <p>
                    <span className="font-medium">Chief complaint:</span>{" "}
                    {summary.chief_complaint}
                  </p>
                  <p>
                    <span className="font-medium">Symptoms:</span>{" "}
                    {summary.symptoms.join(", ")}
                  </p>
                  <p>
                    <span className="font-medium">Onset:</span> {summary.onset}
                  </p>
                  <p>
                    <span className="font-medium">Severity:</span>{" "}
                    {summary.severity}
                  </p>
                  <p>
                    <span className="font-medium">Risk flags:</span>{" "}
                    {summary.risk_flags.length > 0
                      ? summary.risk_flags.join(", ")
                      : "None"}
                  </p>
                  <p>
                    <span className="font-medium">Recommended attention:</span>{" "}
                    {summary.recommended_attention}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-xs text-slate-500">
                  After an AI-assisted call, a structured summary will appear
                  here for nurse review.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Differential Diagnosis Section */}
        {diagnosis && (
          <section className="mt-6">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Differential Diagnosis
                </h2>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  diagnosis.urgency_level === "emergent" 
                    ? "bg-red-100 text-red-700" 
                    : diagnosis.urgency_level === "urgent"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                }`}>
                  {diagnosis.urgency_level.toUpperCase()}
                </span>
              </div>

              {/* Identified Symptoms */}
              {diagnosis.identified_symptoms.length > 0 && (
                <div className="mb-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-700 mb-1">
                    Identified Symptoms
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {diagnosis.identified_symptoms.map((symptom, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-white rounded-full text-xs text-amber-800 border border-amber-200">
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Differential Diagnosis List */}
              <div className="space-y-2 mb-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                  Possible Conditions
                </p>
                {diagnosis.differential_diagnosis.map((dx, idx) => (
                  <div key={idx} className={`p-2 rounded-lg border ${
                    dx.probability === "high" 
                      ? "bg-red-50 border-red-200" 
                      : dx.probability === "medium"
                        ? "bg-amber-50 border-amber-200"
                        : "bg-slate-50 border-slate-200"
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-800">
                        {idx + 1}. {dx.condition}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        dx.probability === "high" 
                          ? "bg-red-100 text-red-700" 
                          : dx.probability === "medium"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-600"
                      }`}>
                        {dx.probability}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">{dx.reasoning}</p>
                    {dx.red_flags.length > 0 && (
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-red-600">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span className="font-medium">Red flags:</span> {dx.red_flags.join(", ")}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Recommended Tests */}
              {diagnosis.recommended_tests.length > 0 && (
                <div className="mb-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-700 mb-1">
                    Recommended Tests
                  </p>
                  <ul className="text-xs text-slate-700 space-y-0.5">
                    {diagnosis.recommended_tests.map((test, idx) => (
                      <li key={idx} className="flex items-center gap-1">
                        <span className="h-1 w-1 rounded-full bg-amber-400"></span>
                        {test}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Clinical Notes */}
              {diagnosis.clinical_notes && (
                <div className="pt-2 border-t border-amber-200">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-700 mb-1">
                    Clinical Notes
                  </p>
                  <p className="text-xs text-slate-700 italic">{diagnosis.clinical_notes}</p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
