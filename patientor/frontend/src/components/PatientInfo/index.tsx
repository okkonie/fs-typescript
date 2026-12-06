import { useParams } from "react-router";
import { Typography, Button } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import patientService from "../../services/patients";
import { Diagnosis, Entry, EntryFormValues, Patient } from "../../types";
import { EntryDetails } from "./EntryDetails";
import { Male, Female } from "@mui/icons-material";
import AddEntryModal from "../AddEntryModal";

interface Props {
  diagnoses?: Diagnosis[];
}

const PatientInfo = ({ diagnoses }: Props) => {
  const [patient, setPatient] = useState<Patient>();
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>();
  const params = useParams();

  useEffect(() => {
    const getPatients = async () => {
      if (!params.id) return;
      const patient = await patientService.getPatient(params.id);
      setPatient(patient);
    };

    getPatients();
  }, [params]);

  const openModal = (): void => setModalOpen(true);

  const closeModal = (): void => {
    setModalOpen(false);
    setError(undefined);
  };

  const submitNewEntry = async (values: EntryFormValues) => {
    if (!patient) return;
    try {
      const entry: Entry = await patientService.addNewEntry(values, patient.id);
      setPatient({ ...patient, entries: patient.entries.concat(entry) });
      setModalOpen(false);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        if (e?.response?.data && typeof e?.response?.data === "string") {
          const message = e.response.data.replace(
            "Something went wrong. Error: ",
            "",
          );
          console.error(message);
          setError(message);
        } else {
          setError("Unrecognized axios error");
        }
      } else {
        console.error("Unknown error", e);
        setError("Unknown error");
      }
    }
  };

  const gender =
    patient?.gender && patient.gender == "male" ? (
      <Male />
    ) : patient?.gender == "female" ? (
      <Female />
    ) : null;

  return (
    <div>
      {patient && (
        <>
          <Typography variant="h4" paddingBottom={1}>
            {patient.name} {gender}
          </Typography>
          <Typography>SSN: {patient.ssn}</Typography>
          <Typography>Occupation: {patient.occupation}</Typography>
          <Typography>Date of birth: {patient.dateOfBirth}</Typography>
          <Typography variant="h5">entries</Typography>
          {patient.entries.map((e) => (
            <EntryDetails entry={e} key={e.id} diagnoses={diagnoses} />
          ))}
          <AddEntryModal
            modalOpen={modalOpen}
            onSubmit={submitNewEntry}
            error={error}
            onClose={closeModal}
            diagnoses={diagnoses}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={() => openModal()}
          >
            Add New Entry
          </Button>
        </>
      )}
    </div>
  );
};

export default PatientInfo;
