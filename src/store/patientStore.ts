import { create } from "zustand";
import {
  PATIENTS,
  Patient,
  PatientWithSeverity,
  sortPatientsBySeverity,
} from "@/lib/patients";

export interface SymptomSummary {
  chief_complaint: string;
  symptoms: string[];
  onset: string;
  severity: string;
  risk_flags: string[];
  recommended_attention: string;
}

export interface DifferentialDiagnosisItem {
  condition: string;
  probability: "high" | "medium" | "low";
  reasoning: string;
  red_flags: string[];
}

export interface DifferentialDiagnosis {
  identified_symptoms: string[];
  differential_diagnosis: DifferentialDiagnosisItem[];
  recommended_tests: string[];
  urgency_level: "routine" | "urgent" | "emergent";
  clinical_notes: string;
}

interface PatientStoreState {
  patients: Patient[];
  sortedPatients: PatientWithSeverity[];
  selectedPatientId: string | null;
  summaries: Record<string, SymptomSummary | null>;
  diagnoses: Record<string, DifferentialDiagnosis | null>;
  setSelectedPatient: (id: string | null) => void;
  updateVitals: (id: string, updater: (v: Patient["vitals"]) => Patient["vitals"]) => void;
  setSummaryForPatient: (id: string, summary: SymptomSummary) => void;
  setDiagnosisForPatient: (id: string, diagnosis: DifferentialDiagnosis) => void;
  recomputeSeverity: () => void;
}

export const usePatientStore = create<PatientStoreState>((set) => ({
  patients: PATIENTS,
  sortedPatients: sortPatientsBySeverity(PATIENTS),
  selectedPatientId: null,
  summaries: {},
  diagnoses: {},
  setSelectedPatient: (id) => set({ selectedPatientId: id }),
  updateVitals: (id, updater) =>
    set((state) => {
      const patients = state.patients.map((p) =>
        p.id === id ? { ...p, vitals: updater(p.vitals) } : p
      );
      return {
        patients,
        sortedPatients: sortPatientsBySeverity(patients),
      };
    }),
  setSummaryForPatient: (id, summary) =>
    set((state) => ({
      summaries: { ...state.summaries, [id]: summary },
    })),
  setDiagnosisForPatient: (id, diagnosis) =>
    set((state) => ({
      diagnoses: { ...state.diagnoses, [id]: diagnosis },
    })),
  recomputeSeverity: () =>
    set((state) => ({
      sortedPatients: sortPatientsBySeverity(state.patients),
    })),
}));


