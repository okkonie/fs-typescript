import express from "express";
import {
  addPatientEntry,
  getNonSensitivePatient,
  addPatient,
  getPatient,
} from "../services/patients.ts";
import { parseEntry, parsePatient } from "../utils.ts";
import { z } from "zod";

const router = express.Router();

router.get("/", (_req, res) => {
  res.send(getNonSensitivePatient());
});

router.post("/", (req, res) => {
  try {
    const patient = parsePatient(req.body);
    const addedPatient = addPatient(patient);
    return res.json(addedPatient);
  } catch (e) {
    if (e instanceof z.ZodError)
      return res.status(400).send({ error: e.issues });
    else return res.status(400).send({ error: "unknown error" });
  }
});

router.get("/:id", (req, res) => {
  const patient = getPatient(req.params.id);
  if (!patient) return res.status(404).send({ error: "Not found" });

  return res.status(200).json(patient);
});

router.get("/:id/entries", (req, res) => {
  const patient = getPatient(req.params.id);
  if (!patient) return res.status(404).send({ error: "Not found" });

  return res.status(200).json(patient.entries);
});

router.post("/:id/entries", (req, res) => {
  try {
    const patient = getPatient(req.params.id);
    if (!patient) return res.status(404).send({ error: "Not found" });

    const entry = parseEntry(req.body);
    const updatedPatient = addPatientEntry(entry, req.params.id);
    if (!updatedPatient) return res.status(404).send({ error: "Not found" });

    return res.status(201).json(entry);
  } catch (e) {
    if (e instanceof z.ZodError)
      return res.status(400).send({ error: e.issues });
    return res.status(400).send({ error: "unknown error" });
  }
});

export default router;
