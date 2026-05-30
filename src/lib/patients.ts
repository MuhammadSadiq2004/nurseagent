export type VitalStatus = "green" | "yellow" | "red";

export type PatientVitalKeys = "bp" | "sugar" | "heartRate" | "spo2";

export interface PatientVitals {
  bp: number; // systolic only for simplicity
  sugar: number;
  heartRate: number;
  spo2: number;
}

export interface MedicalHistory {
  lastVisit: string;
  medications: string[];
  allergies: string[];
  notes: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  conditions: string[];
  vitals: PatientVitals;
  medicalHistory: MedicalHistory;
}

export interface PatientWithSeverity extends Patient {
  severityScore: number;
  overallStatus: VitalStatus;
}

// Phase 1: hardcoded patients with medical history
export const PATIENTS: Patient[] = [
  {
    id: "p1",
    name: "Patient A",
    age: 54,
    conditions: ["Hypertension"],
    vitals: {
      bp: 138,
      sugar: 160,
      heartRate: 98,
      spo2: 96,
    },
    medicalHistory: {
      lastVisit: "2025-12-15",
      medications: ["Lisinopril 10mg daily", "Aspirin 81mg daily"],
      allergies: ["Penicillin"],
      notes: "Patient has been managing blood pressure with medication. Reported occasional headaches last visit.",
    },
  },
  {
    id: "p2",
    name: "Patient B",
    age: 47,
    conditions: ["Type 2 Diabetes"],
    vitals: {
      bp: 128,
      sugar: 180,
      heartRate: 88,
      spo2: 94,
    },
    medicalHistory: {
      lastVisit: "2026-01-10",
      medications: ["Metformin 500mg twice daily", "Glipizide 5mg daily"],
      allergies: [],
      notes: "Diabetes diagnosed 3 years ago. Patient struggles with diet compliance. A1C was 7.8% last check.",
    },
  },
  {
    id: "p3",
    name: "Patient C",
    age: 62,
    conditions: ["Hypertension", "Diabetes"],
    vitals: {
      bp: 170,
      sugar: 240,
      heartRate: 130,
      spo2: 87,
    },
    medicalHistory: {
      lastVisit: "2026-01-20",
      medications: ["Amlodipine 5mg daily", "Metformin 1000mg twice daily", "Insulin Glargine 20 units at bedtime"],
      allergies: ["Sulfa drugs", "Ibuprofen"],
      notes: "Complex case with poorly controlled diabetes and hypertension. Recent hospitalization for chest pain (ruled out MI). Needs close monitoring.",
    },
  },
  {
    id: "p4",
    name: "Patient D",
    age: 39,
    conditions: ["Asthma"],
    vitals: {
      bp: 120,
      sugar: 110,
      heartRate: 88,
      spo2: 98,
    },
    medicalHistory: {
      lastVisit: "2025-11-28",
      medications: ["Albuterol inhaler as needed", "Fluticasone inhaler twice daily"],
      allergies: ["Dust", "Pollen", "Cat dander"],
      notes: "Mild persistent asthma. Well controlled on current regimen. Uses rescue inhaler 1-2 times per week.",
    },
  },
];

export interface SeverityConfigRange {
  green: [number, number] | null;
  yellow: [number, number] | null;
  red: [number, number] | null;
}

export interface SeverityConfig {
  bp: SeverityConfigRange;
  sugar: SeverityConfigRange;
  heartRate: SeverityConfigRange;
  spo2: SeverityConfigRange;
  weights: Record<PatientVitalKeys, number>;
}

// Config-driven severity bands from the spec
export const SEVERITY_CONFIG: SeverityConfig = {
  bp: {
    green: [0, 129],
    yellow: [130, 150],
    red: [151, Infinity],
  },
  sugar: {
    green: [0, 139],
    yellow: [140, 200],
    red: [201, Infinity],
  },
  heartRate: {
    green: [60, 100],
    yellow: [101, 120],
    red: [121, Infinity],
  },
  spo2: {
    green: [96, Infinity],
    yellow: [90, 95],
    red: [0, 89],
  },
  weights: {
    bp: 0.25,
    sugar: 0.25,
    heartRate: 0.25,
    spo2: 0.25,
  },
};

export function getVitalStatus(
  vital: PatientVitalKeys,
  value: number,
  config: SeverityConfig = SEVERITY_CONFIG
): VitalStatus {
  const ranges = config[vital];

  const inRange = (range: [number, number] | null) =>
    range ? value >= range[0] && value <= range[1] : false;

  if (inRange(ranges.red)) return "red";
  if (inRange(ranges.yellow)) return "yellow";
  return "green";
}

// Normalize into [0, 1] where 1 = worst
export function normalizeVital(
  vital: PatientVitalKeys,
  value: number
): number {
  switch (vital) {
    case "bp":
      if (value <= 130) return 0.2;
      if (value <= 150) return 0.6;
      return 1;
    case "sugar":
      if (value <= 140) return 0.2;
      if (value <= 200) return 0.6;
      return 1;
    case "heartRate":
      if (value < 60 || value > 120) return 1;
      if (value <= 100) return 0.2;
      return 0.6;
    case "spo2":
      if (value >= 95) return 0.2;
      if (value >= 90) return 0.6;
      return 1;
    default:
      return 0;
  }
}

export function computeSeverity(
  patient: Patient,
  config: SeverityConfig = SEVERITY_CONFIG
): PatientWithSeverity {
  const statuses: Record<PatientVitalKeys, VitalStatus> = {
    bp: getVitalStatus("bp", patient.vitals.bp, config),
    sugar: getVitalStatus("sugar", patient.vitals.sugar, config),
    heartRate: getVitalStatus("heartRate", patient.vitals.heartRate, config),
    spo2: getVitalStatus("spo2", patient.vitals.spo2, config),
  };

  let score = 0;
  (Object.keys(statuses) as PatientVitalKeys[]).forEach((key) => {
    const status = statuses[key];
    const normalized = normalizeVital(key, patient.vitals[key]);
    score += config.weights[key] * normalized;
  });

  const overallStatus: VitalStatus = Object.values(statuses).some(
    (s) => s === "red"
  )
    ? "red"
    : Object.values(statuses).some((s) => s === "yellow")
    ? "yellow"
    : "green";

  return { ...patient, severityScore: score, overallStatus };
}

export function sortPatientsBySeverity(
  patients: Patient[]
): PatientWithSeverity[] {
  return patients
    .map((p) => computeSeverity(p))
    .sort((a, b) => b.severityScore - a.severityScore);
}


