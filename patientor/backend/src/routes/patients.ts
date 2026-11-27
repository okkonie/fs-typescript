import express from "express";
import {
  getNonSensitivePatient,
  addPatient,
  getPatient,
} from "../services/patients.ts";
import { parsePatient } from "../utils.ts";
import { z } from "zod";

const router = express.Router();

router.get("/", (_req, res) => {
  res.send(getNonSensitivePatient());
});

router.post("/", (req, res) => {
  try {
    const patient = parsePatient(req.body);
    const addedPatient = addPatient(patient);
    res.json(addedPatient);
  } catch (e) {
    if (e instanceof z.ZodError) res.status(400).send({ error: e.issues });
    else res.status(400).send({ error: "unknown error" });
  }
});

router.get("/:id", (req, res) => {
  const patient = getPatient(req.params.id);
  if (!patient) return res.status(404).send({ error: "Not found" });

  return res.status(200).json(patient);
});

export default router;
