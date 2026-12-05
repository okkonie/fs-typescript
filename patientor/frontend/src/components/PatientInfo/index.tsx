import { useParams } from "react-router";
import { Typography } from "@mui/material";
import { useEffect, useState } from "react";
import patientService from "../../services/patients";
import { Diagnosis, Patient } from "../../types";
import { EntryDetails } from "./EntryDetails";
import { Male, Female } from "@mui/icons-material";
import { NewEntryDetails } from "./NewEntryDetails";

interface Props {
  diagnoses?: Diagnosis[];
}

const PatientInfo = ({ diagnoses }: Props) => {
  const [patient, setPatient] = useState<Patient>();
  const params = useParams();

  useEffect(() => {
    const getPatients = async () => {
      if (!params.id) return;
      const patient = await patientService.getPatient(params.id);
      setPatient(patient);
    };

    getPatients();
  }, [params]);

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
          <NewEntryDetails />
          <Typography variant="h5">entries</Typography>
          {patient.entries.map((e) => (
            <EntryDetails entry={e} key={e.id} diagnoses={diagnoses} />
          ))}
        </>
      )}
    </div>
  );
};

export default PatientInfo;
