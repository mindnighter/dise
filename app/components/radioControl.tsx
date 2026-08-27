import { Condition } from "@/types/game";
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";

type RadioControlProps = {
  condition: Condition;
  onChange: (condition: Condition) => void;
};

export function RadioControl({condition, onChange,}: RadioControlProps) {
  return (
    <FormControl>
      <RadioGroup
        row
        defaultValue="under"
        sx={{ justifyContent: "space-around" }}
        value={condition}
        onChange={(event) => {
          onChange(event.target.value as Condition);
        }}
      >
        <FormControlLabel
          value="under"
          control={<Radio />}
          label="Under"
        />

        <FormControlLabel
          value="over"
          control={<Radio />}
          label="Over"
        />
      </RadioGroup>
    </FormControl>
  );
}