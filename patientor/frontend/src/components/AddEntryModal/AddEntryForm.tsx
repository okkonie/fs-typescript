import { useState, SyntheticEvent } from "react";

import {
  TextField,
  InputLabel,
  MenuItem,
  Select,
  Button,
} from "@mui/material";

import {
  Diagnosis,
  EntryFormValues,
  EntryType,
  HealthCheckRating,
} from "../../types";

interface Props {
  onCancel: () => void;
  onSubmit: (values: EntryFormValues) => void;
  diagnoses?: Diagnosis[];
}

const AddEntryForm = ({ onCancel, onSubmit, diagnoses }: Props) => {
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [type, setType] = useState<EntryType>(EntryType.HealthCheck);
  const [healthCheckRating, setHealthCheckRating] = useState(
    HealthCheckRating.Healthy,
  );
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStartDate, setSickLeaveStartDate] = useState("");
  const [sickLeaveEndDate, setSickLeaveEndDate] = useState("");
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");

  const healthCheckRatingOptions = [
    { value: HealthCheckRating.Healthy, label: "Healthy" },
    { value: HealthCheckRating.LowRisk, label: "Low risk" },
    { value: HealthCheckRating.HighRisk, label: "High risk" },
    { value: HealthCheckRating.CriticalRisk, label: "Critical risk" },
  ];

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();

    const baseFields = {
      description,
      date,
      specialist,
      diagnosisCodes: diagnosisCodes.length > 0 ? diagnosisCodes : undefined,
    };

    switch (type) {
      case EntryType.HealthCheck:
        onSubmit({
          ...baseFields,
          type: EntryType.HealthCheck,
          healthCheckRating,
        });
        break;
      case EntryType.OccupationalHealthcare:
        onSubmit({
          ...baseFields,
          type: EntryType.OccupationalHealthcare,
          employerName,
          sickLeave:
            sickLeaveStartDate && sickLeaveEndDate
              ? {
                  startDate: sickLeaveStartDate,
                  endDate: sickLeaveEndDate,
                }
              : undefined,
        });
        break;
      case EntryType.Hospital:
        onSubmit({
          ...baseFields,
          type: EntryType.Hospital,
          discharge: {
            date: dischargeDate,
            criteria: dischargeCriteria,
          },
        });
        break;
    }
  };

  return (
    <div>
      <form onSubmit={addEntry}>
        <TextField
          label="Description"
          fullWidth
          value={description}
          onChange={({ target }) => setDescription(target.value)}
        />
        <TextField
          label="Date"
          type="date"
          fullWidth
          slotProps={{ inputLabel: { shrink: true } }}
          value={date}
          onChange={({ target }) => setDate(target.value)}
        />
        <TextField
          label="Specialist"
          fullWidth
          value={specialist}
          onChange={({ target }) => setSpecialist(target.value)}
        />

        {diagnoses && diagnoses.length > 0 && (
          <>
            <InputLabel>Diagnosis codes</InputLabel>
            <Select
              fullWidth
              multiple
              label="Diagnosis codes"
              value={diagnosisCodes}
              onChange={({ target }) =>
                setDiagnosisCodes(
                  typeof target.value === "string"
                    ? target.value.split(",")
                    : target.value,
                )
              }
              renderValue={(selected) => selected.join(", ")}
            >
              {diagnoses.map((d) => (
                <MenuItem key={d.code} value={d.code}>
                  {d.code} {d.name}
                </MenuItem>
              ))}
            </Select>
          </>
        )}

        <InputLabel>Entry type</InputLabel>
        <Select
          fullWidth
          label="Entry type"
          value={type}
          onChange={({ target }) => {
            setType(target.value);
          }}
        >
          {Object.values(EntryType).map((t) => (
            <MenuItem key={t} value={t}>
              {t}
            </MenuItem>
          ))}
        </Select>

        {type === EntryType.HealthCheck && (
          <>
            <InputLabel>Health check rating</InputLabel>
            <Select
              fullWidth
              label="Health check rating"
              value={healthCheckRating}
              onChange={({ target }) =>
                setHealthCheckRating(Number(target.value) as HealthCheckRating)
              }
            >
              {healthCheckRatingOptions.map((r) => (
                <MenuItem key={r.value} value={r.value}>
                  {r.label}
                </MenuItem>
              ))}
            </Select>
          </>
        )}

        {type === EntryType.OccupationalHealthcare && (
          <>
            <TextField
              label="Employer name"
              fullWidth
              sx={{ marginTop: 2.5 }}
              value={employerName}
              onChange={({ target }) => setEmployerName(target.value)}
            />
            <TextField
              label="Sick leave start"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              value={sickLeaveStartDate}
              onChange={({ target }) => setSickLeaveStartDate(target.value)}
            />
            <TextField
              label="Sick leave end"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              value={sickLeaveEndDate}
              onChange={({ target }) => setSickLeaveEndDate(target.value)}
            />
          </>
        )}

        {type === EntryType.Hospital && (
          <>
            <TextField
              label="Discharge date"
              type="date"
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
              value={dischargeDate}
              onChange={({ target }) => setDischargeDate(target.value)}
            />
            <TextField
              label="Discharge criteria"
              fullWidth
              value={dischargeCriteria}
              onChange={({ target }) => setDischargeCriteria(target.value)}
            />
          </>
        )}

        <Button type="submit" variant="contained">
          Add
        </Button>
        <Button type="button" onClick={onCancel}>
          Cancel
        </Button>
      </form>
    </div>
  );
};

export default AddEntryForm;
