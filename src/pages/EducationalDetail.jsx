import React from 'react'
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from 'dayjs';

const EducationalDetail = ({
  data,
  setData,
  state,
  error,
  errorHelperText,
}) => {
  return (
    <React.Fragment>
      <Typography variant="h6" gutterBottom>
        Education Details
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            autoComplete="given-name"
            id="stateId12th"
            select
            name="stateId12th"
            label="12th Passing State"
            required
            fullWidth
            error={error.stateId12th}
            helperText={errorHelperText.stateId12th}
            value={data.stateId12th}
            onChange={(e) => setData({ ...data, stateId12th: e.target.value })}
            defaultValue="uttar_pradesh"
            variant="standard"
            autoFocus
          >
            {state.map((states) => (
              <MenuItem key={states.id} value={states.id}>
                {states.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12}>
          <TextField
            autoComplete="given-name"
            id="stateId10th"
            select
            name="stateId10th"
            label="10th Passing State"
            required
            fullWidth
            error={error.stateId10th}
            helperText={errorHelperText.stateId10th}
            value={data.stateId10th}
            onChange={(e) => setData({ ...data, stateId10th: e.target.value })}
            defaultValue="uttar_pradesh"
            variant="standard"
          >
            {state.map((states) => (
              <MenuItem key={states.id} value={states.id}>
                {states.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Grid item xs={12}>
            <DatePicker
              views={["year"]}
              label="12th Passing Year"
              minDate={dayjs("2020")}
              maxDate={dayjs("2030")}
              value={data.year12th}
              onChange={(newValue) => {
                setData({ ...data, year12th: newValue });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  name="year12th"
                  fullWidth
                  variant="standard"
                  error={error.year12th}
                  helperText={errorHelperText.year12th}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
         
            <DatePicker
              views={["year"]}
              label="Neet Year - in which student want top qualify"
              minDate={dayjs("2020")}
              maxDate={dayjs("2030")}
              value={data.neetYear}
              onChange={(newValue) => {
                setData({ ...data, neetYear: newValue });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  name="neetYear"
                  fullWidth
                  variant="standard"
                  error={error.neetYear}
                  helperText={errorHelperText.neetYear}
                />
              )}
            />
          </Grid>
        </LocalizationProvider>
      </Grid>
    </React.Fragment>
  );
};

export default EducationalDetail