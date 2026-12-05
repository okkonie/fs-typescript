import { z } from "zod";

export const genderSchema = z.enum(["male", "female", "other"]);

export type Gender = z.infer<typeof genderSchema>;

export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

export enum HealthCheckRating {
  Healthy = 0,
  LowRisk = 1,
  HighRisk = 2,
  CriticalRisk = 3,
}

export const healthCheckRatingSchema = z.enum(HealthCheckRating);

export const baseEntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.string(),
  specialist: z.string(),
  diagnosisCodes: z.string().array().optional(),
});

export const sickLeaveSchema = z.object({
  startDate: z.string(),
  endDate: z.string(),
});

export const dischargeSchema = z.object({
  date: z.string(),
  criteria: z.string(),
});

export const healthCheckEntrySchema = baseEntrySchema.extend({
  type: z.literal("HealthCheck"),
  healthCheckRating: healthCheckRatingSchema,
});

export const occupationalHealthcareEntrySchema = baseEntrySchema.extend({
  type: z.literal("OccupationalHealthcare"),
  employerName: z.string(),
  sickLeave: sickLeaveSchema.optional(),
});

export const hospitalEntrySchema = baseEntrySchema.extend({
  type: z.literal("Hospital"),
  discharge: dischargeSchema,
});

export const entrySchema = z.discriminatedUnion("type", [
  healthCheckEntrySchema,
  occupationalHealthcareEntrySchema,
  hospitalEntrySchema,
]);

export const entrySchemaWithoutId = z.discriminatedUnion("type", [
  healthCheckEntrySchema.omit({ id: true }),
  occupationalHealthcareEntrySchema.omit({ id: true }),
  hospitalEntrySchema.omit({ id: true }),
]);

export type EntryWithoutId = z.infer<typeof entrySchemaWithoutId>;

export type Entry = z.infer<typeof entrySchema>;
export type HealthCheckEntry = z.infer<typeof healthCheckEntrySchema>;
export type OccupationalHealthcareEntry = z.infer<
  typeof occupationalHealthcareEntrySchema
>;
export type HospitalEntry = z.infer<typeof hospitalEntrySchema>;

export const newPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.string(),
  gender: genderSchema,
  occupation: z.string(),
  ssn: z.string(),
});

export const patientSchema = z.object({
  id: z.string(),
  name: z.string(),
  dateOfBirth: z.string(),
  gender: genderSchema,
  occupation: z.string(),
  ssn: z.string(),
  entries: z.array(entrySchema),
});

export type Patient = z.infer<typeof patientSchema>;
export type NewPatient = z.infer<typeof newPatientSchema>;
export type NonSensitivePatient = Omit<Patient, "ssn" | "entries">;
