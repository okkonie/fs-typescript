import {
  type EntryWithoutId,
  entrySchemaWithoutId,
  type NewPatient,
  newPatientSchema,
} from "./types.ts";

export const parsePatient = (object: unknown): NewPatient => {
  return newPatientSchema.parse(object);
};

export const parseEntry = (object: unknown): EntryWithoutId => {
  return entrySchemaWithoutId.parse(object);
};
