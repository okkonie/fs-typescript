import patients from "../../data/patients.ts";
import type { NewPatient, Patient, NonSensitivePatient } from "../types.ts";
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

export const getPatient = (id: string): Patient | undefined => {
  const patient = patients.find((p) => p.id === id);

  return patient;
};
