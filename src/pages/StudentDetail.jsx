import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import PersonalDetail from "./PersonalDetail";
import EducationalDetail from "./EducationalDetail";
import OtherDetail from "./OtherDetail";
import { getState } from "../services/states";
import { getCities } from "../services/city";
import { createStudent } from "../services/student";
import { createAddress } from "../services/address";
import { useNavigate } from "react-router-dom";
import { getNeetCategory } from "../services/neetCategory";
import { getStateCategory } from "../services/stateCategory";
import { pinCode } from "../components/Regex";
import { getUserId, setStudentId } from "../services/serviceToken";

const steps = ["Personal Detail", "Educational Detail", "Other Details"];

function getStepContent(
  step,
  data,
  setData,
  state,
  cities,
  neetCat,
  stateCat,
  searchedCity,
  error,
  errorHelperText
) {
  switch (step) {
    case 0:
      return (
        <PersonalDetail
          data={data}
          setData={setData}
          state={state}
          cities={cities}
          searchedCity={searchedCity}
          error={error}
          errorHelperText={errorHelperText}
        />
      );
    case 1:
      return (
        <EducationalDetail
          data={data}
          setData={setData}
          state={state}
          error={error}
          errorHelperText={errorHelperText}
        />
      );
    case 2:
      return (
        <OtherDetail
          data={data}
          setData={setData}
          error={error}
          neetCat={neetCat}
          stateCat={stateCat}
          errorHelperText={errorHelperText}
        />
      );
    default:
      throw new Error("Unknown step");
  }
}

const StudentDetail = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = React.useState(0);
  
  const [data, setData] = React.useState({
    userId: getUserId(),
    address: "",
    stateId: "",
    cityId: "",
    pincode: "",
    dob: "",
    gender: "",
    stateId12th: "",
    stateId10th: "",
    year12th: "",
    neetYear: "",
    neetCategoryId: "",
    stateCategoryId: "",
    minorityCandidate: "",
    isPhCandidate: "",
    isNri: "",
    isArmedForces: "",
    isEsicQuota: "",
    year10th: dayjs(2023),
    budget: "",
    preference_state_id: "",
  });

  const [state, setState] = useState([]);
  const [cities, setCities] = useState([]);
  const [neetCat, setNeetCat] = useState([]);
  const [stateCat, setStateCat] = useState([]);
  const [searchedCity, setSearchedCity] = useState([]);
  const [apiError,setApiError] = useState("");
  const [error, setError] = useState({
    address: false,
    stateId: false,
    cityId: false,
    pincode: false,
    dob: false,
    gender: false,
    twelve_passing_state: false,
    tenth_passing_state: false,
    twelve_passing_year: false,
    neetYear: false,
    neetCategoryId: false,
    stateCategoryId: false,
    belong_to_minority: false,
    physically_handicap_candidate: false,
    isNri: false,
    armed_force: false,
    isEsicQuota: false,
  });
  const [errorHelperText, setErrorHelperText] = useState({
    address: "",
    stateId: "",
    cityId: "",
    pincode: "",
    dob: "",
    gender: "",
    stateId12th: "",
    stateId10th: "",
    year12th: "",
    neetYear: "",
    neetCategoryId: "",
    stateCategoryId: "",
    minorityCandidate: "",
    isPhCandidate: "",
    isNri: "",
    isArmedForces: "",
    isEsicQuota: "",
  });

  useEffect(() => {
     window.scrollTo(0, 0);
    async function getData() {
      getState()
        .then((response) => {
          setState(response.data.result);
        })
        .catch((err) => {
          console.error("error", err);
        });

      getCities()
        .then((response) => {
          setCities(response.data.result);
        })
        .catch((err) => {
          console.error("error", err);
        });
      getNeetCategory()
        .then((response) => {
          setNeetCat(response.data.result);
        })
        .catch((err) => {
          console.error("error", err);
        });
      getStateCategory()
        .then((response) => {
          setStateCat(response.data.result);
        })
        .catch((err) => {
          console.error("error", err);
        });
    }
    getData();
  }, []);

  useEffect(() => {
    const availableState = state.find((s) => s.id === data.stateId);
    const searchCity = cities.filter(
      (c) => c.stateCode === availableState.code
    );
    setSearchedCity(searchCity);
  }, [data.stateId]);

  const handleStudentDetail = (event) => {
    if (!data.address) {
      setError({ address: true });
      setErrorHelperText({ address: "Please enter your address" });
    } else if (!data.stateId) {
      setError({ stateId: true });
      setErrorHelperText({ stateId: "Please select your state" });
    } else if (!data.cityId) {
      setError({ cityId: true });
      setErrorHelperText({ cityId: "Please select your city" });
    } else if (!data.pincode) {
      setError({ pincode: true });
      setErrorHelperText({
        pincode: "Please enter your 6 digit area pin code",
      });
    } else if (!pinCode.test(data.pincode)) {
      setError({ pincode: true });
      setErrorHelperText({
        pincode: "Please enter correct pinCode",
      });
    } else if (!data.dob) {
      setError({ dob: true });
      setErrorHelperText({ dob: "Please fill your Date of birth" });
    } else if (!data.gender) {
      setError({ gender: true });
      setErrorHelperText({ gender: "Please select your gender" });
    } else if (!data.stateId12th) {
      setError({ stateId12th: true });
      setErrorHelperText({
        stateId12th: "Please select your 12th passing state",
      });
    } else if (!data.stateId10th) {
      setError({ stateId10th: true });
      setErrorHelperText({
        stateId10th: "Please select your 10th passing state",
      });
    } else if (!data.year12th) {
      setError({ year12th: true });
      setErrorHelperText({
        year12th: "Please select your 12th passing year",
      });
    } else if (!data.neetYear) {
      setError({ neetYear: true });
      setErrorHelperText({
        neetYear: "Please select your Neet year",
      });
    } else if (!data.neetCategoryId) {
      setError({ neetCategoryId: true });
      setErrorHelperText({
        neetCategoryId: "Please select your Neet Category",
      });
    } else if (!data.stateCategoryId) {
      setError({ stateCategoryId: true });
      setErrorHelperText({
        stateCategoryId: "Please select your State Category",
      });
    } else if (!data.minorityCandidate) {
      setError({ minorityCandidate: true });
      setErrorHelperText({
        minorityCandidate: "Please select any one of these",
      });
    } else if (!data.isPhCandidate) {
      setError({ isPhCandidate: true });
      setErrorHelperText({
        isPhCandidate: "Selection is mandatory",
      });
    } else if (!data.isNri) {
      setError({ isNri: true });
      setErrorHelperText({
        isNri: "Selection is mandatory",
      });
    } else if (!data.isArmedForces) {
      setError({ isArmedForces: true });
      setErrorHelperText({
        isArmedForces: "Selection is mandatory",
      });
    } else if (!data.isEsicQuota) {
      setError({ isEsicQuota: true });
      setErrorHelperText({
        isEsicQuota: "Selection is mandatory",
      });
    } else {
      setError({
        address: false,
        stateId: false,
        cityId: false,
        pincode: false,
        dob: false,
        gender: false,
        stateId12th: false,
        stateId10th: false,
        year12th: false,
        neetYear: false,
        neetCategoryId: false,
        stateCategoryId: false,
        minorityCandidate: false,
        isPhCandidate: false,
        isNri: false,
        isArmedForces: false,
        isEsicQuota: false,
      });
      setErrorHelperText({
        address: "",
        stateId: "",
        cityId: "",
        pincode: "",
        dob: "",
        gender: "",
        stateId12th: "",
        stateId10th: "",
        year12th: "",
        neetYear: "",
        neetCategoryId: "",
        stateCategoryId: "",
        minorityCandidate: "",
        isPhCandidate: "",
        isNri: "",
        isArmedForces: "",
        isEsicQuota: "",
      });
    }
  };

 

  const handleNext = () => {
    handleStudentDetail();
    if (
      !(
        data.address &&
        data.stateId &&
        data.cityId &&
        data.pincode &&
        pinCode.test(data.pincode) &&
        data.dob &&
        data.gender
      )
    ) {
      setActiveStep(0);
    } else if (
      !(
        data.stateId12th &&
        data.stateId10th &&
        data.year12th &&
        data.neetYear
      )
    ) {
      setActiveStep(1);
    } else if (
      !(
        data.neetCategoryId &&
        data.stateCategoryId &&
        data.minorityCandidate &&
        data.isPhCandidate &&
        data.isNri &&
        data.isArmedForces &&
        data.isEsicQuota
      )
    ) {
      setActiveStep(2);
    } else {
      createStudent(data)
        .then((response) => {
          if (!response.data.error) {
            createAddress({
              studentId: response.data.result.id,
              address: data.address,
              stateId: data.stateId,
              cityId: data.cityId,
              pincode: data.pincode,
            })
              .then((response) => {
                if (!response.data.error) {
                  const studentId = response.data.result.studentId;
                  setActiveStep(3);
                  setStudentId(studentId);
                  navigate("/");
                }
              })
              .catch((err) => {
                console.error("error", err.errors.message);
              });
          } else {
            if (response.data.code === 500){
             setApiError("Something went wrong, Please try again later.");
            }
          }
        })
        .catch((err) => {
          console.error("error", err.errors.message);
        });
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  return (
    <Container component="main" maxWidth="sm" sx={{ mb: 4 }}>
      <Paper
        variant="outlined"
        sx={{ my: { xs: 3, md: 6 }, p: { xs: 2, md: 3 } }}
      >
        <Typography component="h1" variant="h4" align="center">
          Student Details
        </Typography>
         {apiError && <p style={{color:'red'}}>Error : {apiError}</p>}
        <Stepper activeStep={activeStep} sx={{ pt: 3, pb: 5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography variant="h5" gutterBottom>
              Thank you.
            </Typography>
          </React.Fragment>
        ) : (
          <React.Fragment>
            {getStepContent(
              activeStep,
              data,
              setData,
              state,
              cities,
              neetCat,
              stateCat,
              searchedCity,
              error,
              errorHelperText
            )}
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              {activeStep !== 0 && (
                <Button onClick={handleBack} sx={{ mt: 3, ml: 1 }}>
                  Back
                </Button>
              )}

              <Button
                variant="contained"
                onClick={handleNext}
                sx={{ mt: 3, ml: 1 }}
              >
                {activeStep === steps.length - 1 ? "Submit" : "Next"}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Paper>
    </Container>
  );
};
export default StudentDetail;
