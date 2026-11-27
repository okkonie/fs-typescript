import { useParams } from "react-router";
import { Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import patientService from "../services/patients";
import { Patient } from "../types";
import Male from "@mui/icons-material/Male";
import Female from "@mui/icons-material/Female";

const PatientInfo = () => {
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

  const avatar =
    patient?.gender && patient.gender == "male" ? (
      <Male />
    ) : patient?.gender == "female" ? (
      <Female />
    ) : null;

  return (
    <Container>
      {!patient ? (
        <Typography>Loading...</Typography>
      ) : (
        <>
          <Typography variant="h5" paddingBottom={1}>
            {patient.name} {avatar}
          </Typography>
          <Typography>SSN: {patient.ssn}</Typography>
          <Typography>Occupation: {patient.occupation}</Typography>
          <Typography>Date of birth: {patient.dateOfBirth}</Typography>
        </>
      )}
    </Container>
  );
};

export default PatientInfo;
