import React from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import {
  AddressInfo,
  StateInfo,
} from "../components/PopOverInfo/StudentDetail";
import { Stack } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { gender } from "../constants";

const PersonalDetail = ({
  data,
  setData,
  state,
  searchedCity,
  error,
  errorHelperText,
}) => {
  return (
    <React.Fragment>
      <Typography variant="h6" gutterBottom>
        Personal Details
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Stack direction="row-reverse">
            <AddressInfo />
            <TextField
              autoComplete="given-name"
              name="address"
              required
              fullWidth
              id="address"
              label="Address"
              variant="standard"
              error={error.address}
              helperText={errorHelperText.address}
              value={data.address}
              onChange={(e) =>
                setData({ ...data, address: e.target.value && e.target.value.toUpperCase() })
              }
              multiline
            />
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Stack direction="row-reverse">
            <StateInfo />
            <TextField
              autoComplete="given-name"
              name="stateId"
              required
              select
              fullWidth
              defaultValue="uttar_pradesh"
              id="stateId"
              label="State"
              error={error.stateId}
              helperText={errorHelperText.stateId}
              value={data.stateId}
              onChange={(e) => setData({ ...data, stateId: e.target.value })}
              variant="standard"
            >
              {state.map((states) => (
                <MenuItem key={states.id} value={states.id}>
                  {states.name}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="given-name"
            name="cityId"
            required
            select
            fullWidth
            // defaultValue="delhi"
            id="cityId"
            label="City"
            error={error.cityId}
            helperText={errorHelperText.cityId}
            value={data.cityId}
            onChange={(e) => setData({ ...data, cityId: e.target.value })}
            variant="standard"
          >
            {searchedCity.length > 0 ? (
              searchedCity.map((city) => (
                <MenuItem key={city.id} value={city.id}>
                  {city.name}
                </MenuItem>
              ))
            ) : (
              <MenuItem value="">No cities found</MenuItem>
            )}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="given-name"
            name="pincode"
            required
            fullWidth
            id="pincode"
            label="Pin Code"
            error={error.pincode}
            helperText={errorHelperText.pincode}
            value={data.pincode}
            onChange={(e) => setData({ ...data, pincode: e.target.value })}
            variant="standard"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              openTo="year"
              views={["year", "month", "day"]}
              label="DOB"
              value={data.dob}
              onChange={(newValue) => {
                setData({ ...data, dob: newValue });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  name="dob"
                  fullWidth
                  variant="standard"
                  error={error.dob}
                  helperText={errorHelperText.dob}
                />
              )}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="given-name"
            id="gender"
            select
            name="gender"
            label="Gender"
            required
            fullWidth
            error={error.gender}
            helperText={errorHelperText.gender}
            value={data.gender}
            onChange={(e) => setData({ ...data, gender: e.target.value })}
            variant="standard"
          >
            {gender.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default PersonalDetail;
