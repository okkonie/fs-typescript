import patients from "../../data/patients.ts";
import type {
  NewPatient,
  Patient,
  NonSensitivePatient,
  EntryWithoutId,
} from "../types.ts";
import { v1 as uuid } from "uuid";

export const getNonSensitivePatient = (): NonSensitivePatient[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

export const addPatient = (object: NewPatient): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    entries: [],
    ...object,
  };

  patients.push(newPatient);
  return newPatient;
};

export const addPatientEntry = (object: EntryWithoutId, id: string) => {
  const p = patients.find((p) => p.id == id);
  if (p) p.entries.push({ id: uuid(), ...object });
  return p;
};

export const getPatient = (id: string): Patient | undefined => {
  const patient = patients.find((p) => p.id === id);

  return patient;
};
