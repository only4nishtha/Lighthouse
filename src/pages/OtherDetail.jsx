import React from 'react'
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import MenuItem from "@mui/material/MenuItem";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormLabel from "@mui/material/FormLabel";
import { FormHelperText } from '@mui/material';

const minorityCandidate = [
  {
    value: "no",
    label: "No",
  },
  {
    value: "jain",
    label: "Jain",
  },
  {
    value: "muslim",
    label: "Muslim",
  },
  {
    value: "christian",
    label: "Christian",
  },
];

const OtherDetail = ({ data, setData, neetCat, stateCat, error, errorHelperText, }) => {
  return (
    <React.Fragment>
      <Typography variant="h6" gutterBottom>
        Others Details
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="given-name"
            id="neetCategoryId"
            select
            name="neetCategoryId"
            label="Neet Category"
            required
            fullWidth
            defaultValue="neet1"
            variant="standard"
            error={error.neetCategoryId}
            helperText={errorHelperText.neetCategoryId}
            value={data.neetCategoryId}
            onChange={(e) =>
              setData({ ...data, neetCategoryId: e.target.value })
            }
            autoFocus
          >
            {neetCat.map((neet) => (
              <MenuItem key={neet.id} value={neet.id}>
                {neet.category}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            autoComplete="given-name"
            id="stateCategoryId"
            select
            name="stateCategoryId"
            label="State Category"
            required
            fullWidth
            error={error.stateCategoryId}
            helperText={errorHelperText.stateCategoryId}
            defaultValue="neet1"
            value={data.stateCategoryId}
            onChange={(e) =>
              setData({ ...data, stateCategoryId: e.target.value })
            }
            variant="standard"
          >
            {stateCat.map((state) => (
              <MenuItem key={state.id} value={state.id}>
                {state.category}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12}>
          <TextField
            autoComplete="given-name"
            id="minorityCandidate"
            select
            name="minorityCandidate"
            label="Whether Belong To Minority ?"
            required
            fullWidth
            error={error.minorityCandidate}
            helperText={errorHelperText.minorityCandidate}
            variant="standard"
            value={data.minorityCandidate}
            onChange={(e) =>
              setData({ ...data, minorityCandidate: e.target.value })
            }
            defaultValue="no"
          >
            {minorityCandidate.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12}>
          <FormLabel id="isPhCandidate" error={error.isPhCandidate}>
            Whether Physically handicapped Candidate ?
          </FormLabel>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group isPhCandidate"
            value={data.isPhCandidate}
            onChange={(e) =>
              setData({
                ...data,
                isPhCandidate: e.target.value,
              })
            }
          >
            <FormControlLabel value="true" control={<Radio />} label="Yes" />
            <FormControlLabel value="false" control={<Radio />} label="No" />
          </RadioGroup>
          <FormHelperText error={error.isPhCandidate}>
            {errorHelperText.isPhCandidate}
          </FormHelperText>
        </Grid>
        <Grid item xs={12}>
          <FormLabel id="isNri" error={error.isNri}>
            Whether NRI/NRI Sponsored Candidate ?
          </FormLabel>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group isNri"
            value={data.isNri}
            onChange={(e) =>
              setData({
                ...data,
                isNri: e.target.value,
              })
            }
          >
            <FormControlLabel value="true" control={<Radio />} label="Yes" />
            <FormControlLabel value="false" control={<Radio />} label="No" />
          </RadioGroup>
          <FormHelperText error={error.isNri}>
            {errorHelperText.isNri}
          </FormHelperText>
        </Grid>
        <Grid item xs={12}>
          <FormLabel id="isArmedForces" error={error.isArmedForces}>
            Whether Belongs To Armed Force ?
          </FormLabel>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group isArmedForces"
            value={data.isArmedForces}
            onChange={(e) =>
              setData({
                ...data,
                isArmedForces: e.target.value,
              })
            }
          >
            <FormControlLabel value="true" control={<Radio />} label="Yes" />
            <FormControlLabel value="false" control={<Radio />} label="No" />
          </RadioGroup>
          <FormHelperText error={error.isArmedForces}>
            {errorHelperText.isArmedForces}
          </FormHelperText>
        </Grid>
        <Grid item xs={12}>
          <FormLabel id="isEsicQuota" error={error.isEsicQuota}>
            Whether Eligible for ESIC quota seats ?
          </FormLabel>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group isEsicQuota"
            value={data.isEsicQuota}
            onChange={(e) =>
              setData({
                ...data,
                isEsicQuota: e.target.value,
              })
            }
          >
            <FormControlLabel value="true" control={<Radio />} label="Yes" />
            <FormControlLabel value="false" control={<Radio />} label="No" />
          </RadioGroup>
          <FormHelperText error={error.isEsicQuota}>
            {errorHelperText.isEsicQuota}
          </FormHelperText>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default OtherDetail