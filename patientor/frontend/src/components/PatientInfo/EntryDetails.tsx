import { List, Typography, ListItem } from "@mui/material";
import HealthRatingBar from "../HealthRatingBar";
import { EntryType, Entry, Diagnosis } from "../../types";
import { LocalHospital, MonitorHeart, Work } from "@mui/icons-material";

interface EntryProps {
  entry: Entry;
  diagnoses?: Diagnosis[];
}

export const EntryDetails = ({ entry, diagnoses }: EntryProps) => {
  const getDiagnosisName = (code: string) =>
    diagnoses?.find((d) => d.code === code)?.name ?? null;

  switch (entry.type) {
    case EntryType.HealthCheck:
      return (
        <div
          style={{
            border: "1px solid black",
            borderRadius: 12,
            padding: 6,
            marginBottom: 6,
          }}
        >
          <Typography>
            {entry.date} <MonitorHeart />
          </Typography>
          <Typography>{entry.description}</Typography>
          <Typography>diagnose by {entry.specialist}</Typography>
          <HealthRatingBar rating={entry.healthCheckRating} showText={false} />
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
        <div
          style={{
            border: "1px solid black",
            borderRadius: 12,
            padding: 6,
            marginBottom: 6,
          }}
        >
          <Typography>
            {entry.date} <LocalHospital />
          </Typography>
          <Typography>{entry.description}</Typography>
          <Typography>diagnose by {entry.specialist}</Typography>
          {entry.discharge && (
            <Typography>
              discharged: {entry.discharge.date} — {entry.discharge.criteria}
            </Typography>
          )}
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
        <div
          style={{
            border: "1px solid black",
            borderRadius: 12,
            padding: 6,
            marginBottom: 6,
          }}
        >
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
