import { useParams } from "react-router";
import { Container, List, Typography, ListItem } from "@mui/material";
import { useEffect, useState } from "react";
import patientService from "../../services/patients";
import { Diagnosis, EntryType, Patient, Entry } from "../../types";
import {
  Male,
  Female,
  LocalHospital,
  MonitorHeart,
  Work,
} from "@mui/icons-material";

interface Props {
  diagnoses?: Diagnosis[];
}

interface EntryProps {
  entry: Entry;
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

  const getDiagnosisName = (code: string) =>
    diagnoses?.find((d) => d.code === code)?.name ?? null;

  const EntryDetails = ({ entry }: EntryProps) => {
    switch (entry.type) {
      case EntryType.HealthCheck:
        return (
          <div>
            <Typography>
              {entry.date} <MonitorHeart />
            </Typography>
            <Typography>{entry.description}</Typography>
            <Typography>diagnose by {entry.specialist}</Typography>
            <List>
              {entry.diagnosisCodes?.map((c) => (
                <ListItem key={c}>
                  {c} {getDiagnosisName(c)}
                </ListItem>
              ))}
            </List>
          </div>
        );
      case EntryType.Hospital:
        return (
          <div>
            <Typography>
              {entry.date} <LocalHospital />
            </Typography>
            <Typography>{entry.description}</Typography>
            <Typography>diagnose by {entry.specialist}</Typography>
            <List>
              {entry.diagnosisCodes?.map((c) => (
                <ListItem key={c}>
                  {c} {getDiagnosisName(c)}
                </ListItem>
              ))}
            </List>
          </div>
        );
      case EntryType.OccupationalHealthcare:
        return (
          <div>
            <Typography>
              {entry.date} <Work /> {entry.employerName}
            </Typography>
            <Typography>{entry.description}</Typography>
            <Typography>diagnose by {entry.specialist}</Typography>
            <List>
              {entry.diagnosisCodes?.map((c) => (
                <ListItem key={c}>
                  {c} {getDiagnosisName(c)}
                </ListItem>
              ))}
            </List>
          </div>
        );
    }
  };

  return (
    <Container>
      {!patient ? (
        <Typography>Loading...</Typography>
      ) : (
        <>
          <Typography variant="h5" paddingBottom={1}>
            {patient.name} {gender}
          </Typography>
          <Typography>SSN: {patient.ssn}</Typography>
          <Typography>Occupation: {patient.occupation}</Typography>
          <Typography>Date of birth: {patient.dateOfBirth}</Typography>
          <Typography variant="h6">entries</Typography>
          {patient.entries.map((e) => (
            <EntryDetails entry={e} key={e.id} />
          ))}
        </>
      )}
    </Container>
  );
};

export default PatientInfo;
