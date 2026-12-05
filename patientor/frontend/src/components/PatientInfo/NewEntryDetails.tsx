import { Select, MenuItem, Typography, Input } from "@mui/material";
import { Diagnosis, EntryType } from "../../types";
import { useState } from "react";

interface Props {
  diagnoses?: Diagnosis[];
}

export const NewEntryDetails = ({ diagnoses }: Props) => {
  const [entryType, setEntryType] = useState<EntryType>(EntryType.HealthCheck);
  const [date, setDate] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [specialist, setSpecialist] = useState<string>("");
  const [addedDiagnoses, setAddedDiagnoses] = useState<Diagnosis[]>([]);

  return (
    <div
      style={{
        border: "1px dotted black",
        borderRadius: 12,
        padding: 12,
        marginBottom: 6,
      }}
    >
      <Typography variant="h5">New entry</Typography>
      <Select
        value={entryType}
        fullWidth
        onChange={(event) => setEntryType(event.target.value as EntryType)}
      >
        {Object.values(EntryType).map((type) => (
          <MenuItem key={type} value={type}>
            {type}
          </MenuItem>
        ))}
      </Select>
      <Input
        style={{ marginTop: 6, padding: 6 }}
        type="date"
        value={date}
        fullWidth
        onChange={(event) => setDate(event.target.value)}
      />
      <Input
        value={description}
        fullWidth
        placeholder="description *"
        onChange={(event) => setDescription(event.target.value)}
      />
      <Input
        value={specialist}
        fullWidth
        placeholder="specialist *"
        onChange={(event) => setSpecialist(event.target.value)}
      />
      <Select
        type="multiple"
        value={addedDiagnoses}
        fullWidth
        onChange={(event) =>
          setAddedDiagnoses(event.target.value as Diagnosis[])
        }
      >
        {diagnoses &&
          diagnoses.map((d) => (
            <MenuItem key={d.code} value={d.code}>
              {d.code} - {d.name}
            </MenuItem>
          ))}
      </Select>
    </div>
  );
};
