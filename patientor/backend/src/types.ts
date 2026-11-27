import { z } from "zod";

export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

export const genderSchema = z.enum(["male", "female", "other"]);

export type Gender = z.infer<typeof genderSchema>;

export const newPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.string(),
  gender: genderSchema,
  occupation: z.string(),
  ssn: z.string(),
});

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Entry {}

export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: Gender;
  occupation: string;
  entries: Entry[];
}

export type NewPatient = Omit<Patient, "id" | "entries">;
export type NonSensitivePatient = Omit<Patient, "ssn" | "entries">;
