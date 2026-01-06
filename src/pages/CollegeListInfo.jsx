import React from "react";
import { useEffect, useMemo, useState } from "react";
import {
  Grid,
  Paper,
  TableContainer,
  Container,
  Typography,
  Button,
  Select,
  MenuItem,
  Box,
  FormControl,
  InputLabel,
  Card,
  ListItem,
  List,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { getCollegeCount, getFindByRank, getFindByMarks } from "../services/colleges";
import DataTable from "react-data-table-component";
import PrintIcon from "@mui/icons-material/Print";
import jsPDF from "jspdf";
import "jspdf-autotable";
import {
  getSelectedStateStore,
  getStudentFindRankStore,
  getStudentMarksStore,
  getStudentRankStore,
  getUserId,
} from "../services/serviceToken";
import { findUser } from "../services/user";
import styled from "styled-components";
import image from "../pgBannerBackground.png";
import { useLocation } from "react-router-dom";
import ProgressBar from "../components/ProgressBar/ProgressBar";
import {  useNavigate } from "react-router-dom";
const customStyles = {
  rows: {
    style: { fontFamily: "Poppins, sans-serif" },
  },
  headCells: {
    style: {
      fontFamily: "Poppins, sans-serif",
      whiteSpace: "wrap",
      textOverflow: "ellipses",
      fontSize: "16px",
      fontWeight: "600",
    },
  },
  cells: {
    style: {
      overflow: "hidden",
      whiteSpace: "wrap",
      textOverflow: "ellipses",
    },
  },
};

const TextField = styled.input`
  height: 32px;
  width: 200px;
  border-radius: 3px;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border: 1px solid #e5e5e5;
  padding: 0 32px 0 16px;

  &:hover {
    cursor: pointer;
  }
`;

const ClearButton = styled(Button)`
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  height: 34px;
  width: 32px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
`;

const FilterComponent1 = ({ filterText1, onFilter1, onClear1 }) => (
  <React.Fragment>
    <Box sx={{ margin: "5px 0" }}>
      <FormControl>
        <TextField
          fullWidth
          id="search"
          type="text"
          placeholder="Search College"
          aria-label="Search Input"
          value={filterText1}
          onChange={onFilter1}
          style={{
            width: "226px",
            borderRadius: "5px 5px 5px 5px",
            border: "1px solid #bdbbbb",
            fontSize: "13px",
          }}
        />
      </FormControl>
    </Box>
    <ClearButton
      type="button"
      onClick={onClear1}
      sx={{
        backgroundColor: "#d31414",
        color: "white",
        height: "34px",
        minWidth: "30px",
        marginRight: "10px",
        "&:hover": {
          backgroundColor: "#d31414",
        },
      }}
    >
      X
    </ClearButton>
  </React.Fragment>
);

const FilterComponent2 = ({ filterText2, onFilter2, onClear2 }) => (
  <React.Fragment>
    <Box
      sx={{ minWidth: { lg: 150, md: 150, sm: 275, xs: 275 }, margin: "5px 0" }}
    >
      <FormControl fullWidth>
        <InputLabel
          id="demo-simple-select-label"
          sx={{ top: "-7px", fontSize: "13px" }}
        >
          Seat Type
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={filterText2}
          label="Seat Type"
          onChange={onFilter2}
          sx={{
            height: "34px",
            fontSize: "13px",
          }}
        >
          <MenuItem value={"Government"}>Government</MenuItem>
          <MenuItem value={"Management"}>Management</MenuItem>
          <MenuItem value={"Private"}>Private</MenuItem>
          <MenuItem value={"NRI"}>NRI</MenuItem>
          <MenuItem value={"Minority"}>Minority</MenuItem>
          <MenuItem value={"ESIC"}>ESIC</MenuItem>
          <MenuItem value={"General"}>General</MenuItem>
          <MenuItem value={"Sikkim Govt"}>Sikkim Govt</MenuItem>
          <MenuItem value={"NRI Lapsed"}>NRI Lapsed</MenuItem>
        </Select>
      </FormControl>
    </Box>
    <ClearButton
      type="button"
      onClick={onClear2}
      sx={{
        backgroundColor: "#d31414",
        color: "white",
        height: "34px",
        minWidth: "30px",
        marginRight: "10px",
        "&:hover": {
          backgroundColor: "#d31414",
        },
      }}
    >
      X
    </ClearButton>
  </React.Fragment>
);

const FilterComponent3 = ({ filterText3, onFilter3, onClear3 }) => (
  <React.Fragment>
    <Box
      sx={{ minWidth: { lg: 150, md: 150, sm: 275, xs: 275 }, margin: "5px 0" }}
    >
      <FormControl fullWidth>
        <InputLabel
          id="demo-simple-select-label"
          sx={{ top: "-7px", fontSize: "13px" }}
        >
          State
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={filterText3}
          label="Counselling"
          onChange={onFilter3}
          sx={{
            height: "34px",
            fontSize: "13px",
          }}
        >
          <MenuItem value={"Andaman & Nicobar"}>Andaman & Nicobar</MenuItem>
          <MenuItem value={"Andhra Pradesh"}>Andhra Pradesh</MenuItem>
          <MenuItem value={"Arunachal Pradesh"}>Arunachal Pradesh</MenuItem>
          <MenuItem value={"Assam"}>Assam</MenuItem>
          <MenuItem value={"Bihar"}>Bihar</MenuItem>
          <MenuItem value={"Chandigarh"}>Chandigarh</MenuItem>
          <MenuItem value={"Chattisgarh"}>Chattisgarh</MenuItem>
          <MenuItem value={"Dadra & Nagar Haveli"}>
            Dadra & Nagar Haveli
          </MenuItem>
          <MenuItem value={"Delhi"}>Delhi</MenuItem>
          <MenuItem value={"Goa"}>Goa</MenuItem>
          <MenuItem value={"Gujarat"}>Gujarat</MenuItem>
          <MenuItem value={"Haryana"}>Haryana</MenuItem>
          <MenuItem value={"Himachal Pradesh"}>Himachal Pradesh</MenuItem>
          <MenuItem value={"Jammu & Kashmir"}>Jammu & Kashmir</MenuItem>
          <MenuItem value={"Jharkhand"}>Jharkhand</MenuItem>
          <MenuItem value={"Karnataka"}>Karnataka</MenuItem>
          <MenuItem value={"Kerala"}>Kerala</MenuItem>
          <MenuItem value={"Ladakh"}>Ladakh</MenuItem>
          <MenuItem value={"Lakshadweep"}>Lakshadweep</MenuItem>
          <MenuItem value={"Madhya Pradesh"}>Madhya Pradesh</MenuItem>
          <MenuItem value={"Maharashtra"}>Maharashtra</MenuItem>
          <MenuItem value={"Manipur"}>Manipur</MenuItem>
          <MenuItem value={"Meghalaya"}>Meghalaya</MenuItem>
          <MenuItem value={"Mizoram"}>Mizoram</MenuItem>
          <MenuItem value={"Nagaland"}>Nagaland</MenuItem>
          <MenuItem value={"Odisha"}>Odisha</MenuItem>
          <MenuItem value={"Pondicherry"}>Pondicherry</MenuItem>
          <MenuItem value={"Punjab"}>Punjab</MenuItem>
          <MenuItem value={"Rajasthan"}>Rajasthan</MenuItem>
          <MenuItem value={"Sikkim"}>Sikkim</MenuItem>
          <MenuItem value={"Tamil Nadu"}>Tamil Nadu</MenuItem>
          <MenuItem value={"Telangana"}>Telangana</MenuItem>
          <MenuItem value={"Tripura"}>Tripura</MenuItem>
          <MenuItem value={"Uttar Pradesh"}>Uttar Pradesh</MenuItem>
          <MenuItem value={"Uttarakhand"}>Uttarakhand</MenuItem>
          <MenuItem value={"West Bengal"}>West Bengal</MenuItem>
        </Select>
      </FormControl>
    </Box>
    <ClearButton
      type="button"
      onClick={onClear3}
      sx={{
        backgroundColor: "#d31414",
        color: "white",
        height: "34px",
        minWidth: "30px",
        marginRight: "10px",
        "&:hover": {
          backgroundColor: "#d31414",
        },
      }}
    >
      X
    </ClearButton>
  </React.Fragment>
);

const FilterComponent4 = ({ filterText4, onFilter4, onClear4 }) => (
  <React.Fragment>
    <Box
      sx={{ minWidth: { lg: 150, md: 150, sm: 275, xs: 275 }, margin: "5px 0" }}
    >
      <FormControl fullWidth>
        <InputLabel
          id="demo-simple-select-label"
          sx={{ top: "-7px", fontSize: "13px" }}
        >
          Fee Range
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={filterText4}
          label="Counselling"
          onChange={onFilter4}
          sx={{
            height: "34px",
            fontSize: "13px",
          }}
        >
          <MenuItem value={"1 Crore- 1.25 Crore"}>1 Crore- 1.25 Crore</MenuItem>
          <MenuItem value={"1.25 Crore - 1.5 Crore"}>
            1.25 Crore - 1.5 Crore
          </MenuItem>
          <MenuItem value={"10 Lakh - 20 Lakh"}>10 Lakh - 20 Lakh</MenuItem>
          <MenuItem value={"20 Lakh - 40 Lakh"}>20 Lakh - 40 Lakh</MenuItem>
          <MenuItem value={"40 Lakh - 60 Lakh"}>40 Lakh - 60 Lakh</MenuItem>
          <MenuItem value={"60 Lakh - 80 Lakh"}>60 Lakh - 80 Lakh</MenuItem>
          <MenuItem value={"80 Lakh - 1 Crore"}>80 Lakh - 1 Crore</MenuItem>
          <MenuItem value={"Greater than 1.5 Crore"}>
            Greater than 1.5 Crore
          </MenuItem>
          <MenuItem value={"Less than 10 Lakh"}>Less than 10 Lakh</MenuItem>
        </Select>
      </FormControl>
    </Box>
    <ClearButton
      type="button"
      onClick={onClear4}
      sx={{
        backgroundColor: "#d31414",
        color: "white",
        height: "34px",
        minWidth: "30px",
        marginRight: "10px",
        "&:hover": {
          backgroundColor: "#d31414",
        },
      }}
    >
      X
    </ClearButton>
  </React.Fragment>
);

const FilterComponent5 = ({ filterText5, onFilter5, onClear5 }) => (
  <React.Fragment>
    <Box
      sx={{ minWidth: { lg: 150, md: 150, sm: 275, xs: 275 }, margin: "5px 0" }}
    >
      <FormControl fullWidth>
        <InputLabel
          id="demo-simple-select-label"
          sx={{ top: "-7px", fontSize: "13px" }}
        >
          Institution type
        </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={filterText5}
          label="Counselling"
          onChange={onFilter5}
          sx={{
            height: "34px",
            fontSize: "13px",
          }}
        >
          <MenuItem value={"Government"}>Government</MenuItem>
          <MenuItem value={"Private"}>Private</MenuItem>
          <MenuItem value={"Deemed"}>Deemed</MenuItem>
        </Select>
      </FormControl>
    </Box>
    <ClearButton
      type="button"
      onClick={onClear5}
      sx={{
        backgroundColor: "#d31414",
        color: "white",
        height: "34px",
        minWidth: "30px",
        marginRight: "10px",
        "&:hover": {
          backgroundColor: "#d31414",
        },
      }}
    >
      X
    </ClearButton>
  </React.Fragment>
);

const CollegeListInfo = () => {




const location = useLocation();
const navigate = useNavigate();

const { paymentSuccessStatus, orderType } = location.state || {};

  const [collegeData, setCollegeData] = useState([]);
  const [studentUserData, setStudentUserData] = useState({
    name: "",
    email: "",
    mobile: "",
    student: {
      gender: "",
      stateId12th: "",
      stateId10th: "",
      isPhCandidate: "",
      areaId: "",
      quotaId: "",
      armedForceId: "",
      minorityId: "",
      neetCategoryId: "",
      stateCategoryId: "",
      area: { area: "" },
      quota: { quota: "" },
      state10th: { name: "" },
      state12th: { name: "" },
      minority: { minority: "" },
      armed_force: { armedForce: "" },
      neet_category: { category: "" },
      state_category: { category: "" },
      address: {
        address: "",
        pincode: "",
        stateId: "",
        cityId: "",
        state: { name: "" },
        city: { name: "" },
      },
    },
  });

  const [collegeDataCount, setCollegeDataCount] = useState("");

  const StudentName =
    studentUserData.name.charAt(0).toUpperCase() +
    studentUserData.name.slice(1);

  // Reading from Local storage
  const studentMarksStore = getStudentMarksStore();
  const studentRankStore = getStudentRankStore();
  const selectedStateStore = getSelectedStateStore();
  const studentFindRankStore = getStudentFindRankStore();
  const userId = getUserId();

  // Marks
  const studentMarksConverted = JSON.parse(studentMarksStore);
  const marks = "" + studentMarksConverted;

  // Rank
  const studentRankStoreStr = "" + studentRankStore;
  const studentRankConverted = JSON.parse(studentRankStore);
  const rank = "" + studentRankConverted;
  
  // Min Max Rank
  const studentFindRankConverted = JSON.parse(studentFindRankStore);
  const minRank = studentFindRankConverted === null ? "" : studentFindRankConverted.minRank;
  const maxRank = studentFindRankConverted === null ? "" : studentFindRankConverted.maxRank;
  const minRankValue = "" + minRank;
  const maxRankValue = "" + maxRank;

  // State Ids
  const selectedStateConverted = JSON.parse(selectedStateStore);
  const selectedStateValue = selectedStateConverted?.map((state) => state.stateId);
  const selectedStates = selectedStateValue?.sort((a, b) => a - b).join(",");

  const headings = [
    { title: "College Name", field: "CollegeName" },
    { title: "State", field: "State" },
    { title: "Institution Type", field: "InstitutionType" },
    { title: "YOP", field: "YearOfInception" },
    { title: "MCC or State", field: "CounsellingSeat" },
    { title: "Seat Type", field: "SeatType" },
    marks && marks !== "null"
      ? { title: "Cut off Marks", field: "MarksMax" }
      : { title: "Cut off Rank", field: "RankMax" },
    { title: "Annual Fee", field: "TuitionFee" },
    { title: "Total Course Fee", field: "TotalFee" },
  ];

  const quotaValue =
    studentUserData.student.quota === null
      ? "NA"
      : studentUserData.student.quota.quota;
  const minorityValue =
    studentUserData.student.minority === null
      ? "NA"
      : studentUserData.student.minority.minority;

  var base64Img =
    "data:image/jpeg;base64, iVBORw0KGgoAAAANSUhEUgAAAmwAAAF6CAYAAACk8gQ+AAAKN2lDQ1BzUkdCIElFQzYxOTY2LTIuMQAAeJydlndUU9kWh8+9N71QkhCKlNBraFICSA29SJEuKjEJEErAkAAiNkRUcERRkaYIMijggKNDkbEiioUBUbHrBBlE1HFwFBuWSWStGd+8ee/Nm98f935rn73P3Wfvfda6AJD8gwXCTFgJgAyhWBTh58WIjYtnYAcBDPAAA2wA4HCzs0IW+EYCmQJ82IxsmRP4F726DiD5+yrTP4zBAP+flLlZIjEAUJiM5/L42VwZF8k4PVecJbdPyZi2NE3OMErOIlmCMlaTc/IsW3z2mWUPOfMyhDwZy3PO4mXw5Nwn4405Er6MkWAZF+cI+LkyviZjg3RJhkDGb+SxGXxONgAoktwu5nNTZGwtY5IoMoIt43kA4EjJX/DSL1jMzxPLD8XOzFouEiSniBkmXFOGjZMTi+HPz03ni8XMMA43jSPiMdiZGVkc4XIAZs/8WRR5bRmyIjvYODk4MG0tbb4o1H9d/JuS93aWXoR/7hlEH/jD9ld+mQ0AsKZltdn6h21pFQBd6wFQu/2HzWAvAIqyvnUOfXEeunxeUsTiLGcrq9zcXEsBn2spL+jv+p8Of0NffM9Svt3v5WF485M4knQxQ143bmZ6pkTEyM7icPkM5p+H+B8H/nUeFhH8JL6IL5RFRMumTCBMlrVbyBOIBZlChkD4n5r4D8P+pNm5lona+BHQllgCpSEaQH4eACgqESAJe2Qr0O99C8ZHA/nNi9GZmJ37z4L+fVe4TP7IFiR/jmNHRDK4ElHO7Jr8WgI0IABFQAPqQBvoAxPABLbAEbgAD+ADAkEoiARxYDHgghSQAUQgFxSAtaAYlIKtYCeoBnWgETSDNnAYdIFj4DQ4By6By2AE3AFSMA6egCnwCsxAEISFyBAVUod0IEPIHLKFWJAb5AMFQxFQHJQIJUNCSAIVQOugUqgcqobqoWboW+godBq6AA1Dt6BRaBL6FXoHIzAJpsFasBFsBbNgTzgIjoQXwcnwMjgfLoK3wJVwA3wQ7oRPw5fgEVgKP4GnEYAQETqiizARFsJGQpF4JAkRIauQEqQCaUDakB6kH7mKSJGnyFsUBkVFMVBMlAvKHxWF4qKWoVahNqOqUQdQnag+1FXUKGoK9RFNRmuizdHO6AB0LDoZnYsuRlegm9Ad6LPoEfQ4+hUGg6FjjDGOGH9MHCYVswKzGbMb0445hRnGjGGmsVisOtYc64oNxXKwYmwxtgp7EHsSewU7jn2DI+J0cLY4X1w8TogrxFXgWnAncFdwE7gZvBLeEO+MD8Xz8MvxZfhGfA9+CD+OnyEoE4wJroRIQiphLaGS0EY4S7hLeEEkEvWITsRwooC4hlhJPEQ8TxwlviVRSGYkNimBJCFtIe0nnSLdIr0gk8lGZA9yPFlM3kJuJp8h3ye/UaAqWCoEKPAUVivUKHQqXFF4pohXNFT0VFysmK9YoXhEcUjxqRJeyUiJrcRRWqVUo3RU6YbStDJV2UY5VDlDebNyi/IF5UcULMWI4kPhUYoo+yhnKGNUhKpPZVO51HXURupZ6jgNQzOmBdBSaaW0b2iDtCkVioqdSrRKnkqNynEVKR2hG9ED6On0Mvph+nX6O1UtVU9Vvuom1TbVK6qv1eaoeajx1UrU2tVG1N6pM9R91NPUt6l3qd/TQGmYaYRr5Grs0Tir8XQObY7LHO6ckjmH59zWhDXNNCM0V2ju0xzQnNbS1vLTytKq0jqj9VSbru2hnaq9Q/uE9qQOVcdNR6CzQ+ekzmOGCsOTkc6oZPQxpnQ1df11Jbr1uoO6M3rGelF6hXrtevf0Cfos/ST9Hfq9+lMGOgYhBgUGrQa3DfGGLMMUw12G/YavjYyNYow2GHUZPTJWMw4wzjduNb5rQjZxN1lm0mByzRRjyjJNM91tetkMNrM3SzGrMRsyh80dzAXmu82HLdAWThZCiwaLG0wS05OZw2xljlrSLYMtCy27LJ9ZGVjFW22z6rf6aG1vnW7daH3HhmITaFNo02Pzq62ZLde2xvbaXPJc37mr53bPfW5nbse322N3055qH2K/wb7X/oODo4PIoc1h0tHAMdGx1vEGi8YKY21mnXdCO3k5rXY65vTW2cFZ7HzY+RcXpkuaS4vLo3nG8/jzGueNueq5clzrXaVuDLdEt71uUnddd457g/sDD30PnkeTx4SnqWeq50HPZ17WXiKvDq/XbGf2SvYpb8Tbz7vEe9CH4hPlU+1z31fPN9m31XfKz95vhd8pf7R/kP82/xsBWgHcgOaAqUDHwJWBfUGkoAVB1UEPgs2CRcE9IXBIYMj2kLvzDecL53eFgtCA0O2h98KMw5aFfR+OCQ8Lrwl/GGETURDRv4C6YMmClgWvIr0iyyLvRJlESaJ6oxWjE6Kbo1/HeMeUx0hjrWJXxl6K04gTxHXHY+Oj45vipxf6LNy5cDzBPqE44foi40V5iy4s1licvvj4EsUlnCVHEtGJMYktie85oZwGzvTSgKW1S6e4bO4u7hOeB28Hb5Lvyi/nTyS5JpUnPUp2Td6ePJninlKR8lTAFlQLnqf6p9alvk4LTduf9ik9Jr09A5eRmHFUSBGmCfsytTPzMoezzLOKs6TLnJftXDYlChI1ZUPZi7K7xTTZz9SAxESyXjKa45ZTk/MmNzr3SJ5ynjBvYLnZ8k3LJ/J9879egVrBXdFboFuwtmB0pefK+lXQqqWrelfrry5aPb7Gb82BtYS1aWt/KLQuLC98uS5mXU+RVtGaorH1futbixWKRcU3NrhsqNuI2ijYOLhp7qaqTR9LeCUXS61LK0rfb+ZuvviVzVeVX33akrRlsMyhbM9WzFbh1uvb3LcdKFcuzy8f2x6yvXMHY0fJjpc7l+y8UGFXUbeLsEuyS1oZXNldZVC1tep9dUr1SI1XTXutZu2m2te7ebuv7PHY01anVVda926vYO/Ner/6zgajhop9mH05+x42Rjf2f836urlJo6m06cN+4X7pgYgDfc2Ozc0tmi1lrXCrpHXyYMLBy994f9Pdxmyrb6e3lx4ChySHHn+b+O31w0GHe4+wjrR9Z/hdbQe1o6QT6lzeOdWV0iXtjusePhp4tLfHpafje8vv9x/TPVZzXOV42QnCiaITn07mn5w+lXXq6enk02O9S3rvnIk9c60vvG/wbNDZ8+d8z53p9+w/ed71/LELzheOXmRd7LrkcKlzwH6g4wf7HzoGHQY7hxyHui87Xe4Znjd84or7ldNXva+euxZw7dLI/JHh61HXb95IuCG9ybv56Fb6ree3c27P3FlzF3235J7SvYr7mvcbfjT9sV3qID0+6j068GDBgztj3LEnP2X/9H686CH5YcWEzkTzI9tHxyZ9Jy8/Xvh4/EnWk5mnxT8r/1z7zOTZd794/DIwFTs1/lz0/NOvm1+ov9j/0u5l73TY9P1XGa9mXpe8UX9z4C3rbf+7mHcTM7nvse8rP5h+6PkY9PHup4xPn34D94Tz+49wZioAAAAJcEhZcwAALiMAAC4jAXilP3YAACAASURBVHic7J0HmCVF1f7LT8WASBBFQQURUUeiiGRYMpKjZFgRUHJGiS4gQYJERXIWiRIkieAiCkpQVFwD+mcVUcTwYRbT9z+/rdM7PT3V3VV9u+/cmTnv8/Qzd7q7quv27a5669Q573nZ//3f/zmDwWAwGAwGw+DiZWPdAIPBYDAYDIYuMOOF/7xR/qwi27KyvUO2t8o2j2xzyPZ32X4j289ke1y26UPzvPTHY9TUWhhhMxgMBoPBMGEgJG05+fNB2TaU7T2yvaTidI6vJdseWvZJ+XOhbJcIeftbx01NghE2g8FgMBgM4xpCtF4lf7aXbV/nrWlNsYRs58h2hNR5pPy9QojbQPiOGWEzGAwGg8EwLiGkiqXNPWU7SrY3tlj1m2S7TLbt5Bo7C2n7bYt1N4IRNoPBYDAYDOMOQqTWkD8XyPbODi+zvmyPyrW2ENL2nQ6vUwsjbAaDwWAwGMYNhDy9VP4cL9vHZfufPlxyYdm+KtddT0jbI324XhBG2AwGg8FgMIwLqK/aF2TbtM+Xnlu2e+T6U4S0fbfP154FI2wGg8FgMBgGHkKWXiF/bpVt3TFqAnIgt0k73i+k7Tf9vrgRNoPBYDAYDOMBl7qxI2sZ0HG7US1t/+nnhY2wGQwGg8FgGGgIQdpb/uzQsPi/nBfG/b5sz8v2ctkWlY2ghdc3qG9V5/3nTmzYnkYwwmYwGAwGg2FgIWQNcnVag6I/lO082a4bmuelvw/UC3FDYPcU2d6cWPcnpPyX+unPZoTNYDAYDAbDIONU2V6dcD6aaYfKdrUQqv+WnSTHsLxdI8TrLvl7nWzrJFwDsvcZKbtav4R1jbAZDAaDwWAYSAghWlr+bJlQ5FHZNhcS9avYAnLuH+Q6G8vHL7k00kaO0p1luzKhTGMYYTMYDAaDwTCoONBV5wLNg+XJdYSA/Sn1IlLmRSFtLI8ijrtwQtFPSjmWXF9MvWYqjLAZDAaDwWDoGUJc5pM/y8g25Hz2Af5eKWTmiob1zSl/tok8/R+yfbAJWcsgZf9XrrmbfPyKiyeJb3E+cfx5Ta8bCyNsBoPBYDAYkiDEhgwDS8k2RbaVZHufbG9zo4nOH2VrRNicX56cM/LcC4Rw/aThdWZD6rhfvtuNLp4oAhLFX9S1lc0Im8FgMBgMhloIKZlL/mwk2+ayrS3b/BHF1iSVVEPNsg8knHtRg/rL8AnZtnLxaa8WdF5y5LIW2zAKRtgMBoPBYDAEIWQLixmWLpb9NpHtlYlVkB1gedm+2eDyK0We96wQwh80qL8MpKEiaCFF6uMguVeXdxkxaoTNYDAYDAbDCChR21a2I2VbssfqIHxJhE3TUL078vSeyZpqve2k2zsaVME9miLbV3ttSxmMsBkMBoPBYJgNIS8rOu9Ev1xLVULYPplYhhRQL488d5Qobgzke2L9IzJ0R9lWc/GBBmXY3RlhMxgMBoPB0CVU+Z90SwfL9tIWq16JiM+heV7614QyC7R4/dnQ74hvHCRtU5e+xFuFLaX+eYk2bbHO2TDCZjAYDAbDJIcQDQIIvuh8nsy2MYdsq8t2V0KZeRPOna/uBPl+RLEicrudbG9IqDsFT8i2kGxG2AwGg8FgMLQLITNEOd4n27s6vAzLoimELQWLhHbK92JZNfNLi/WHS8VM2a6W7ao2ZEWqYITNYDAYDIZJCpbw5M+9rh2yRoTkM7JBXH6hGzpsf5PtZ4l1leYADWCxbMlV/r5W/t/a+SXPKS5emiMFfKcbZLtKtgctl6jBYDAYDIbOoOK3WIeGeqjmx7Ld7ryz/TfJy9lG21xaIAH+dshqYEVDIy4lUXws/i3b3c6TtNvle/69g2tUwgibwWAwGAyTE3vKtmGDcqSBIuH554S4fKfdJs3G84nnn9BJK5x7zHmS9gX5rqltahVG2AwGg8FgmGTQpdCTGxTFmra/kJeZ7bZoFFha/afzAQv9xi/dsF/ajDG4fhDRhE1+3CXkz8/GwgxoMBgMBoOhVezrfBaCFJwq28f74bMl1/iX8A584Zbo+lqKP8t2k/PWtOly/RQfur4gxcJGGOyWsh3fUVsMBoPBYDBEQggNWmVvEXLxWGI5BGJ3S7zcna5PZC0HZDK6JGzkNyXgApJ2i3y3v3V4rZ6RQtgel+0m+aE/I1+qkaqwwWAwGAyG5pAx+FXyZzPnNcXWcz4i8z2J1SzlSqQwKnBan8ka+JrzkhxtAyIISbtWvtOv26pUfpvFu5T2iCZs0og/SmN+5LwZ9biuGmQwGAwGg2EYGs2J8CwkDcmK1+YOD8nx98oY/e2EKpuknPp+gzK9os00TxCza2S7Uu5V699FfgOI5SfJSdrVcmpq0AEhrftKg041XzaDwWAwGLqDylRABNAUW7jiVIhcCmFbpEFzIIl9XV0TnvFTuQfIhryzYRWkwiJ7A9a0+6S+/7TWuBykjZvIn0udz326huson2gqYbtNtmmy7SDbJa23xmAwGAyGSQxd8tzDeZL2/shi20m5w4SQ/Dvy/DkbNA0i8nSDcr3iRtmOSizzkGwXyHaz3JO/tN+kYShZo41ZonrI80AQNtZ9fy7bfs4Im8FgMBgMbYPltE+4iPyYObxRtnVdfOqnJiTmCCEnOOa/0KBsL7jepRO2x6SdV3bRmDzkfmwvfy53I6VHtpL9+3SxCplE2HA4lIYQ9nqw/F1F/v9G2w0yGAwGg2GyQsbVF2V8haR8NLEoS6exhO1XiXWDxWV7XNqGUgTE7Y8N6kiGXOd7cs1vyccVEortKWXOlrL/r6t2Sf2Hyp9PudGpr1g6JijkC21fs4lwLvmzDnZeIdkIm8FgMBgM7QLR1lTCtrmQiLmEpPw54tym2QkWdd6i9B+5Fsujzzmf9QDSgpXplfqXDUvhv3XDovcn53OL4vB/j7QzZXmV5c0UwkY7zpc2btB2ZCs5S+XPhc67hpWBZdGBIGwwXW76NtLwA+Vm/G/LbTIYDAaDYTIDHyysQ4smlCF/JlqpV0ScC2FjaTNVODcDuTsX060RhD98U/6c7ryfWR2pgvyc5PzSbyyQPDnGtagdK23Gp5AAhsXrro1Gnnyv37R1bZBM2HRZFAc7rGywyHPabJDBYDAYDJMZOs5iZTs2sShjci1h0ywCdzgf2DBWWNF5Z/37pC27SpueLTsRfzDUKeTjpxOvMU3K/U3Kn95LQ6WOuZ0nfvs4T1brALfaTraze7luqNImyC+LGmEzGAwGg6FdQNiwEL0kocyaQi4WqiI/OVzkxpawZVhbtm9JuzfEX63iPJZF8RtbMKFu7t1pUvfSzuc/TVoRlHKvkT97y3aYbPOnlHXep3AgCBvLojNle48FHxgMBoNhMkPGQTTStpLtrLZEU6Wep9TZfsWEYviSQcJOjaj/AamflFbva9jENrGQbPdIe1Yu820jbZQcP0Q+XtugfsjT+lIeC91lVUuVKlK8svMWMiyWry07twYPNyxXikaETc213LQjnAUfGAwGg2GSQcZABnKyDjCok4WAgf67st3X4mXwl0ohbAByUkvYFFiO7ndpVryugH/aF+S+rsqSbegE2c9xcqCu26D+18t2svPZCCCqjzgvU0b+ULTv3sQlnL/fKZIqISCie2CPdYxCUwsbyAjb1vLl95Mb+aeW2mQwGAwGw8BBxjrGTJzZIWlIN7yqcAr72yRsyHuc6UbqfNVhSWnnMjImP1F3opwzXc493/llv0EATv2kvzyz4hwIG0ETqUuUGfBBW8GlRZ2mACveoV3kXW1M2MjFJT804blLyrat8+vhBoPBYDBMKJCr0/mlRqQcqiIVt5Rz92b5ro3rSj2/k/rQVtsssShWtlrCpmCZEcvSlMRrdIWj5TtfXCZPIvt/SZCCfLzdjdZAG0v8U7Z9pX2dcaFeLGzg886bGGG8RtgMBoPBMGEgxODDzi9tLRFZZC7ZNnd+bGwLBB+kErYdpO0fi8mdKef8Q86lflbNNmzSwJbBcuQusn2m7ARp850qXJsaNdoVnpJtJ2nXI11epFfClmmjrEiSWmnsD1tok8FgMBgMg4C3u3iyloFl0TYJ25dcumYa/lhEX3455mRcmjQn5v7Op8Vqqs/WFjAClRI2IG0+U0VsT+hPk4KAENPOI6U9f+36Yj0RNmngTLlhBBysKtuHZDu8lVYZDIZKyHs3r/PJmIlmerdsb5MNraDN5b18fCzbZjBMIGDdOiKxzDryfr5R3sPn2miAWsCQ0tojsSjEMYqw6XWIbj1LrnWZ/GXJkahX/LxeEVkF5IXghTaWKZeVdrxF2vRM1UlynACC3zkvL/byqnM7wFec91X7br8u2KuFDVzjPGHbWW4cLPPfLdRpMBgKkPcLx+NtnF8uWNOFO6hlZDPCZjC0ABnPZsh7x/u0XEIxxlWSglc5zqeCaNFUwrYFOmLyHZISvWuOUAjQOSpxgRbZy9wwX/ivG5l2iu1fmZO9apeRAYEJJSoSQ4ntBhC/Kc5/77r2fk6u+aTzXOStDa6VCqJqT5LrthlcEoU2CBtRLIjD4YjJ+vdtLdRpMBgU0hnReeHsfKJsC9ecnrp8YzAYqoGVLYWwAZz+2yRsX5cNfbK3JZRhuXALF0F6yqBWtyQFCCWIBDw8IX3Xec4vWaZaKQGTz6i2yzW/LtciAJJsBES8tm1tI4gErnPeWK5g9EzYpPF/kBt1p/OOliyLGmEzGFqCvFs44F4p20aBwywXPOi8RY38vvhQvNC/1hkMkwI445/m0sbL98q7+x4ZH3/QRgNU+xQL0tGJRVkWbUzYeoUGPRwpbX+X8+QxBQslXgtieaBcC+sg7lmQ5jkTr5kHWnBfdT591g1S/5j3rW1Y2AAPEoRtQ7lZ8xOK3FK9BsOkhbxLOA5jdn93bjekjFyB+Jk83oXWj8FgGAaq+PIu3isfP5BYFLL08RabgqUvlbCtJW1fUL7Dr1psRxOc4tIJ29xNLiTf9f/Jn4/K90YUmOhXJrtTXH3i+H/IRuDkg7rdl5rKqmu0RdjyUSys3Z/bUr0Gw6SEdDavlj9YrvNkjZneAQPQ+RoMkw1YqVIJ2w7q191WqqofS33IRrw/oRgisbhT9JT8vAWQWYBlxVcnlOkp6lJ13K7WLZsALyrbAs5b3vDPw18P7jJTtl+09Vt1hVYIm0axMJjs7nx0iRE2g6E3oG+4TO7/o+Q9O2msGmOYOFBH8imyLS/P1KfGuDnjBbfKBgGYK6HMW5y/z/e32A7IRwphAywNjilhgwjJc5dK2H7dcht+3Xad/UZbFjbAgwRhW05+mCXk5jzZYt0Gw6SBvD/MAvOpYs41smboFfJcEa3HMh0D+JtlYxD9fJ10wiBA2glRQmJiKecd74kGZPB/pfNLWVhJSOg9w/l8no+U5aNsAk08fpN8nJpYlHvdJmFD+/QMl+ZUv7S0fSn5Dt9rsR1JQOZE/rwusdh3umjLeEabhI01XxyfeZGQHTBNNoOhGQjeyd5NfCiOHMO2GMYxZKB8g/NLYhC19xYOY2kj3dIp/W5XDJRgbinbps63/aUJxf8s5fH/JGDgViErL7bQJIwSUxPLbCXt2LfFVFW/lfrukY8bJxaFOI7lmLyXS0swj2/uvR21ZdyiNcKmJk/UnXGy3Ek+HxGTFsNgMIzC2rnPd6TqKBkmN6TvJSE5qvWQtA1cdT/PQD4whE0taZDIj7iRLgGpyFJEsZGP8xL5eyYBBD3UScTgL523Tsbitc47vl/bw3WLwJ8ulbDtMFZjslx3FfnzscRiD44Hy2+/0aaFDTADgbDh3LeebHe1XL/BMBnw9tznp8esFYZxBbVIHeS8uHJshN17SGwug+O3u2tZPZSoHaRb22mR5neeMOwt18Fn7/QmFrecUSLVUgUpbpOwkfScSdxrEsogkYHY9ldabEct5H6tJX++6OKzJWQw38oAWiVsaM7ID8S687LOL4saYTNMCmgWAiwC73M+EolB55+y/Uy26Ylii/n3slFou2FSYkHn/YhTAaEYM8Im7w5jBU7xr+/4UpDCTzpvbdqhYUohrFuphG09ud4CPVr3ZkPq+btqn34wsSgW174QNiXgiOVyr1KWsgFL2cYdAmjbwgbQZIOwbSY/2tya5sJgmHCQ55tZIxo/WDQI+S8lV5reBl+Wb0ZUjWzHfPp5pV7baZg0YMnuWZcoOCrYXp7Pw/udVlBlFtAUXLef13U+VdLDcv095Dtfk1Rwnpc+mTNKxIJxdjvnMwK1BQhNKmHbUtq+d5dJytXKi1LEh116kAEgEndP05cMowvCRhTLqbLhR8FAdnEH1zAYxgzSKa3o/Gx1WxffKZHa5gEpu6t0Rl+oOfdhN5xi6n1SBvmFR5u11jBZgH+SLtkdlliUCL51ZLu7/VaFIe1cTf5c57z7zFiA8ekqFZU9LbEsrj8phA3QX7RJ2L7WoAxLqPj0RZNU1YN8MeT7hkHG+Yhd+iqkRiDe72rQrgyQtF1V+NYQQOuETW72s/JDPuD8ejmmbiNshnEPeabJ4bmzbouXnIZfDHI2REvzbpEAOS98y7LpFVLXT+U9eazicgxkWaJnIquuwRdEyvyyh69gmByATKQSNsBz3RfCJs8yivdMWubox/UqwLt1qrTnP/JufTqhHP5oGCVSlvqQuxoimXxSC0sAqZH6/uCGLfGxYPk7xaq4m2xn6bXwm4NUsbIwr0vTVIvBgfK9vthynRMKXVjYAA80hG1VNKWMMRvGK3TZBqvFGi4clk7+OvSZIFkPICJdKM9M/ELnfdsAg9QFajUrU9VGt4lkz6vq/++Q7ftS5jj5e5m5GRjKgNaWPCf4Zi2dWHRz/I5UHb4zyDWwSkMquxp7muB0adcz8t1viDkZAVY5H1+w9ROvA1lqU6KHNEqrJJZZB000+Q7PRZ4PiYeYvt5152NIP3iQtOmcjuqfMOjqpSHrwXnOD07M3I7r6DoGQ9f4rfNm/jxZY3kAjSAckG+p0liSY9+RDnKK80sYmQ4Wf+nsg461mugZ6zT+bm/Q3QQxnCnbiXLsIT32LacWvUFPqWLoKyBEqYQNawmaZ1e03xwPeW5X1foHiawB3u3LpH1Pynv0w8gyvPuphG1HucbRLb6rTSzu3HvSR54Zc7K09aesCDi/WtAFEDxmGfS2juqfUOjkxSFhqor7zdICks/HmxOhYTwCR2x5frEYH5TbvZfsvyihjr/i4Ox8Pr2M+DHbLo2EkjJPSxmseje7kcuqDKzr6JaB1HBYsX/kPIHLlN5tCXVyAosw2mqp0XlMrjshbPiKOf8sp8o7ZGBShOWZiQpSNzjOo3H2TtmQjsCvNEWYtQhyS16Nf2pkhoRbXLq0BqLyq8s2Pb15QbzQsBy/cxRhU2Bl27fhtaowXbbd6Os6qHtcgUwU8mdZuReV71+XMx1eTggbmlKYbb/e4bUMhi6BxSJP2FBejyZsAJ0reSl5B1bTXevL/y+pmsjIsR+hkSUf95ftAOdlG0IgPc+QbltmO6Us/jLkQLzY3BImD+S3/pX89pCb1OjLNaXcQvghd9As3AKaLKk95bzkx+erBKSl3fiVIiOBZfp/GrXQW755z0+tO1EnYTfr9VLA+dPTmxZEUxHcZaXt70GGK/L8tgkbz9fRsl0x2Q05Kn8yzfk+vvZZ6pKwYeL8t16DhhhhM4xLKNmC/AzpLsjW60kTk1gVFrWMsBFdCgGrHBzVJw7HaJyiEaNGPoRMCMVl2mBx3T6m0YOHtqUFZUiD3H+sK8/0cYBiyS6VsGWpqmoJSwrku1PnRonFsHIdK9sZMRYvOecn8udDci2C3Pjub0tuqMcxUscVke8JE7lUwraN1H9AS76Cc/ZQFivbxyPPne58QFVT62gG+rqzZDu/S2mR8QJ5DrZ2/n5kMjy1kb+dETb5Qf4gDaIBmKt5SPcvOmQbDOMIdM5ZAnYSL+M8fV5iHT8p/I+cQpQ1QzWy7tSNlx2fNszohNSzLASBg5yF0uYwELMEi8PxpiYR0h/IvWbJjk6ZwZHl7SmumRxDExBtx6CYOqjznLRG2FSr8MTEYpCZzeU5TU6aLmW+IdckSfwdsi2fWt75JU6yIhwccS7tS9W9o376jjbUE8os7jHAn+7IGH86tSby3DbRy6N+7hMrEvj7/rNBHRMKci9ZdTzX+cl3hp/FWLa7dv7kpYGwMbiQT+26jq9nMMyGvBg835AaIjSJtMyyD8x0fuB8JMHiQSg8KunZcgsDWyphKy7VNJ5lS7vxX/maKxAA+c5Y7hio6FxZHl0kdxiCeLec834p/7Om1zaUQ585LKGQNPq8V+UOs68vhI3lQ2kLpG2nxKJLSrllpPwTLTWFnKALJ5zPMt+2TchaBk2Qzm+AvNRSDar4qJQ/tS6SUnXv8G89NLF+7kkbhG2o/pRSMLGb4jyZigHLorGEjT6We8+S8S0JEakTGjp5YTLA0v0rC4ej+oWuCRvWgDP0M6ZjI2yGTqEDJtFbWDbwoawStiWV2n7SoXy1rl455xc6y5yiu1bAb0aXYmKRF9uEcLXuVybt+b3znSvEDD0uSAMOxtmgiW7Tpc5bfAwtQX0NIWQ7uOHI3iK21uetXysNWIVTCZvTMj0TNn0XD0ksdo7cn57TEjGhUb03Um6lpneDZO8p2/ER57L8mkrYEMNeQ9r4QGK52ZDyTEBTM1oUwe+cQtjOKDlGZhaCnRD8po/8ZlXk/GSETiCY4L+j5JSxJ2zqNE3kGss16yXqvxgM0YgcMIt4j2z3arqWCyPOZwCckvufDu/YyPYR3Zn3d7mm61RAutzxRRWypmPOpB5WpwOR41/u8voTHXIPsVLwDPDcxVg7sPAyiYjS+2oBaIX92qVnEyDX5sdC6vaJYMnnrQnno2kYQ5KioOKyBBFc2qD4HlL2pLp3tAfdO3JsNiZszqe66hVbSdv3jSFXCP7KuehNsiqAMPgzzudJfrKBL++kAUE88gf/47o0YmNP2BSYRY/UazGYpihKGwyl0JcBh2YGzCVKTsNhmdnfz51fksxSqWQO+0gfnK/ZB+pmm5m+YGbOxg/kE3XLqkSDOm/lymbEODS3NjDVQf1Jye9HDsTse3PPjLA1hJK1mS5dOgOC1xfClluyi/HHygOCR2BLr8/HDonnX6FL/W3ictn2cun+bPy+WEXujDi3ie7dhvLbrC7fN3mJXFNC7ZNaLgB8LLHAXxtzsrR16xauOSkgvxH9wn7O9/Nz1Zz+y9go/n4QNlh5pu7MoGGEzdAT1OGe5XUGldCAyYzxFj3nK8UZpCYovsANZxKAyH1OQ91LI9LIMCDn3O58jlywqGwry/aNirYiHk0OwT11F0uWG0ldz1d+yZYh1/uutIVgg/frrn4n3J5QQONO7+eKiUU/IOXml/K/66JdAbBkl0rYQE+EXpdDP1B74khc3/R6ZVAR6mnO+1OnYisXR9ia6t6dmaD7lgdLkwsklikDE4gowmaIwwyfa/p82ZaJLBJN2jsnbCqJgJYOa7dLyeflZN/jXV/XMHGh/imLuJEdJMt/050foG6qCptX8z7CswxIq+tunk+I2OdrLn+1GyZsgA4vSNjkGpA5LHKZ79ojzg+ET9VcoyvQMWSEbYGG0iSGYfAspBK2LML4M+03ZzQIHkDB35VboMuwhZR7TZX2WQ1wUUjxHSOi9VsNr1UHfOIy15wUbIqlpG5puAfdO+4RWYCi01Vh0Zc/H644hZWElCAPXJUWMLmf3iH3Ef/gk2Xb3aVpAQ4OYVNg6ThaP5NM1giboRSEPUdEMRK1mU959nEpc1rsNeTcF+U6vFikosmIH+SrjrDR+WMdmV///6DqKv1T286AjOYUSxbrFMq+RbbvyfYyOQ9/HQZSLHYI2/5vbNt7wC8K/xOQYYStOejXWOp+eWI5SHtfCJuCScynEssgB7KFlm2C99WfMgIzGliaoqBWNvzYUuVKeMeJMv1OxLmXu2ZW6yOkbf9b13dBquQPuTarfKHQStvc+fE1ljDAAfCHOzvyfEMB6vLyIeffsflrTg9h4Agbg2BG2LaXL3iIabIZ8ig4cC+miutVy0ZYN6a5YZ8sfDGiCRuQ+p+S67DksYnumkLoNWSuosy/5BwG6syHhFnVRrIPDR386cjTV6bonnf+ntd5EV02hG33kbq7jqIuvu8WydUDeD7ld4PAb5pYtEmEcS+g/2Xmn5oBgPexKWFLtWZ1kV0hD5ZbGVBT01eRpSeGsOGrjbtDVVR6GRDGniJ/yTM64lqyH984gpWwqtVZLG9Ui+p05+W0YsFKgBG25uC9YvLNO7aS81b3kB5mCLjG/Cj2Qn0hbCTUlYcI1r+c8wMVzotX9+PahsGG+ngx6E1xIwcUZpKfLSunEWAkQV9Fd60s/y/aIAVTnrARzs/S6JM1ZXh2806/DIhFXZ0MRJkRRUYamCxCGt83/O/m1f/p5K9V36YuLS/5ZTGWoLoeJCcDIDSphA1ERxj3CvW3Q7pm7cSia0u5BVnya3DZtySe3+nkQb7Dz+W7kMs3NfggylKIAULqJ9L8iOTGeWzofCACVnByazI2k3A91lcNl5BT9DPPZB1hgyh8gXOl7Y+lN9eQQZfMH9FtFjQgbhXdWGkpiyJ/MCX7Sb8sbIAZznL6+WjysJlWi8H5SKVQ58KAVkrYFBCnjLAxc8bCdULi9Yv+ZIjL1hG2b2m5TFOnSNYgQyx1EnDzlVDkmzz/LDmRGgb/FYgq7T9b9j+BWnvSN4iAXm+z3K77WpBtMDj3Jec19eZJLLdTTIRxi+BdSSVsuAoQ6Xl6g+vNW3/KCPSa9igGaImlEra3J5xLmqED3Uix5FS81aVJoWQg12rWb2HtY+L36sI5f3c+tzCE7stdywpNZmjWgut1o/8l8CekY5cUJdxPwoaDd+ZHQSqdz8uX2F6+2N/72AbD4OE1JftXlOdjMXk+flpRlpcBU/4c+j8kL5WwJWcfUJ8YfOim5XZDfu5zQfnm3QAAIABJREFU3rfu5jpnbc2lR95CrBcZMWWA5Puk+v/EAJeE/HLNBR1cY9JBLSvIdOyRWBR5GSYb/cqxzOQhNIjXgXeqCWGbo/6UEXhjg2ukAivjMYllonOSEvktzwI+jdFBBC0Bf9jZeUGlHX+SdkDMcM9gQoDeWxaM9cc+t83gwXPBhHn1wv6BJWwzC//T+EdjleYNExb5XIf5BOtYnBgsppUVVH0xljQ3112La9qlR8rKBJAPvcZ3rc66lgGLxSfcsE8MJK1OHHEUpAwacCyHbKy7lpP/V5X9rQ3kqsH2sdwurH4xcgWGOPAspBI2gL9mXwgbUdO5QTwFS0u5pRCITSyXar15d+L5TcDSHxOrFPmNVMspRgnet16zEKRg30AeSmQl6MsQ6P55H9tiCEAn+VhfkQLKnj8s80nvVT8J23yBfSjN3y9fBI2cI+RLfb+P7TEMBvIWNnIfYgXK/DZYNjquZtmIwXLz3P+QvCjCphGdu+d23aiWr1oQxSrlScWysu4i8GCuKjmRCiCuuHHuf/Sfeh7IkWVwPvE2Ao4ZscSPbmqvdRtG4EHnJ6SLJJbbRn6j/auCXFoGVpZUwgZ4pw5PLPOnxPPnI90SgUCJ5aKhpHWmS1vmfBVRgLFL12rdIlfol5q0sQHOk2uOCgyRfTyTD/apDYYIEFAiz8ZlbnjM+bpmo4lGPwlblYgiMggISl7hPHEzTZjJgzxhg+zgCHuA/k/HSsTNwxXl6RiRxMh8ZrbVKOQYiQCSuS+un5ntHBXbaAVkMSNsLDVBtC5PrIMXGUvzT3JtKZrNk6ASAESV7etGRqYi4bFBYDZu6AG5JfLU54dnFqJ+U/utCuJe57NspIqukqrqiESfx18nXgPgnN21RiFyQSmELWlABXKf7pD7hb9Sah7VVBBVfmDH1zC0C1xTWInBdzs5y0U/CdtHa47jS4SWyZaqTH2eOUVOCuQJG/6MzBYPyO1jdl9K2FRPDR+iLJMAeURJ/l46w9W0ISe5YasBRHGzBksH+NDhaJz3obs8sY4MRLxmhG3xqhNVoBGr4kzZ8JXDYZslGDSjpsi2ghvtm0cS7G0aRNFOGGhKnz915OjPc5tK2ADLov0ibERu8vunEjaerTWdz00aizodxRCY8JzfoFwKUnUH/9jwecGnjKCkJhHEMcAHdR8LHBpfwBhFjlrnI3oHk7Cp4nus0jadKg56u6ul5J7uWmYYAIwgbGTBkN8dMdvMpwWL2UGZMG0JsHTtmfsf4hQkbGTacF6AMrOMfV/PT16Olzb9XnW4sujLNVU/rokF6w+5z3PWLMOw3MQ78tqIeiGjdA6n19zDCQ25nwQ64cPFckTrfmNyb3+sqapSoxBZWXgdz1LbbQJKUsnMATFE8y9VhywD5VMIWxP3Ft6fhTv2uUrV/2wkLI2xQb4LlhQmdW2SNpQV6A8vbLFOQ39B383k5NupBftlYatKpVEG/NvuloeegfdQOsSW22QYDOSDDrKIYQjYifoZnzaW02+tqIMBGO2iLKKLlDKvxZ+Ef9SihtVtH60rP2hhkUOm4+VyHuSGwAcc8i+MTNtEWzPChlULGYQkAV9FfunyhapZvQ4G+KdsVFEfpPdK2S7qigyMF8i94jdHKw8H8i4d/bGypRI2rLOkqqqTsImG5vHcwPnvClko0whMASsfe8f6eDpvFecZTiGIvD+MFV3q06XKh/yw6YXU+k+2CPoyrPmpwsVFkB/58C79/Azdg4mzPBebNMns0Tlhk4bRWWzdQxX4eKwv9RCSfgKRge20zFAHIi7lz4skDu/wMnkLWzb7xR8I/7Kss8cCVkrY1IeIATlbkkIHaSsVa2bQQp/tTSXF88tDDOgr63Y42jlS9yU17S/qcNHWJMKm4sF5jawnIooRWZ0RNu7bM84rsmPlud0mOB5ybw91IxNzd+noj/8lvkupqapiNAdrId8LORied1INvaHX+grgPWUZ/pqYkzWCGwX31OjPj0q5kzuUe1ow8fzYqPEg1Kmc9FPoMmLZX66mSBEseRKUd4bUlbyEZhhMNPXT74eFbT0Xt3RTBTpAnCt3kQefiLrPdpV3brJD7i+ijVmKKNLL/E5lJroiAEUftkyVHAtS5ny/sfw/T0iANoeiDxEDYJllgU6UJRuyD7B8iSWAhMmQpiwXHM/sxXLdN8p1TwzW4oI6XEs1kEHA8pcfYGN8ms6VjSCdf5m2UhjyOzBA7lfY3ZmjPxZZueY9bmTEbwxWbBohmXtf2bqWxuAaUYRNgbtAaptI60a+6dYzfmjOx6USi7UiOSW/7UNyfayvWDxx30AsvKx/YmzD6s8k9QaT5TBk6AdhS9amqgDO1jh578XMWR7kfoVOTwrIPWUQYxadN91DYO6RY6t0FF04irApWGrMCFtmpb24rJKAD1GxM8QKhdI5PiVfDi0TqjWYiQHiu9m7cYLs/7acf1fFdyjqcEF2D6s4P39NrHkn5XYhpHtZXTn1R6vKtWrwRDyELh39eRZSCVuWpWNazMks9zv/PlBmiut9qS0W68q13yTPXmwEKDI9Bze4zpHIH3SQCQfNxZTk3LhItJZ1RN0cIGG3al/zXufT1GWSV7zPBIV81wTlDSF0StjkoWRpqosoGRyIb5f6yZ6AA+aMDq4xGcFyc6jzx/oEaVu9gyXpMsKG1QoLSUa8GGRLCZuCwTLvQ0QHiaUO69sNdZYorGXy5xT5nsxosSS8xA2njPpyRURWUYdrezn/43URXHIOA3s+Dynt/YilbGsN/O77B/Z36eh/m2w8Z3WJuouo1BxUvzRWKyBpTKpSMxa0AZaV0XH7dOT5RD4zAUldhuR8sgUcnViuDh9KPP/mrgJ1tK95SDfDOIG8hyR1X9f5SHyeU0g2k/mbUjXVmqBrCxtJtefqsH46sO/KTTxP/k6zpaGeAeHJC8nS2eL7BWkhCASSvG7LhCIUdECH9oIGnGT+j6tFRJChS4QPUfZco+i/XmqDpMy16qi+s+4iPJ9sBLeXnJ/50GUpaSplEORclj+x4mGVyztlH2ZW4/Yg9/KxQsRxhtYd/XPX/LtaqndLLIo22EquMIBLXVhhIGkEs/QjfVMdWBaNImwMYNJ+fEBT00GBw3A1aMt/VuoiICk1G0XdBNEwCcDkzvn+gneQFZFiIA0Tgely3lZd+9h3Tdh26Lh+wHdgGWuWVUP+XtGRztJkAJaiX7jh5MPcR0jIyfo/D+t1RD61qJFXZmEDEMiMsGXLRie5EqjGDVbXDXXXmuqD9lyDdhH0sJMbfjkJww4Stlxb8zkEKTuCsElbWP7Y23lNwjxRxWcFR/jPNWinoRr5iOM8WnH0LwGWvVTCBpggPKSz+B30/1g5pH5hWWnfEkPDicbrcJHz70VKOigAqWbitELD7CGzoUE9+HumRMsS+NPacqhhfEGeGaKJCeraUf8Wo4sZ/3ims/Fhimy3SbkpXerHdkbYpOE4927QVf0BEO2H78+eM3x+0sf7eO0JAZ0RsxR4hO7CUoRfGMmfD9V9LOPhjP+hlohxFWHD1MyyVZa0nEG2lLApGKAzwsbzTcTcWamNku/2E/mOpLhaQXetVnP+D+V8chVmidtnySA4/0IT2r+L80ENxSVnIummSvlvpbbREIVixHEGHP0Xk/v+05hKEvX1iObLT3xigebgYs47pPfLL60JeA8/XnuWm/VePCPfiejZHRtcB8vo9VJ+s6ZLkzrw0idUvr8BnGQT/8kFDUpZxfmJEtqF8+YO8ywgVcNKCrJPM/U4MjT0L3NoWf6/oKs2dmlhI9ggVfOmDbCs8Ijc/Evl75GRWlqGYdC5HZH7n84ZawHRW7vqPv4+79LzC4ZQSthUr4Yggb1017sRvq0h4zj1MiPPluJpfzJhU/CCZoTtbczUIwR8M8LG9SGcLGm9JnAu9w/L5Wcs4rk7aMQxBGqNwiE6Z56NaWVlIWnOEw3OW1gd7mvdAQITn1gwAKyTWKYJ8LWZ7rwlkGTlqRIgO8r3OzLBZ4fIfpaUmow3TPpx0t8201WMhS6D8h1XSbzmN2W7MbGMYRyDSYHzS/2LFg4RuU2/fnUgSwzLn6dJ2X+7YTcBXIrGJWHbuf6UzsDslBuHFtc052VALM1VBAjgICrSeaIBtnRedoL7iaUri4DDx+R5Of/0Hi8Z9GHLgZdlr9z/PFelhI0BVX2Ipuqu5eT/oYaBKXmndAZ4HL2rCBuWBO5H9l6FcoKylMTS5+UJIqR9gdwn3pt3Yi0c67a0DJ6hImEDoxz95X/INc88RA2LaH4pjwCqLyRcM5WwdQ3eAQgMg88vZ+144T/LunBgRhVYsp0i2/0xJ6u1mqXRvWpPDgPShj/inlLX9LqTcYNwPr0d3ys1OIP3ey+zrk064P+ekTWCxSBdTLoejngW6M9Z+ZkV+RsxsW+MTgib+uqsXHti92DGerbzy6QoRN851g0aJ2CwyQgbEgKbqSM+VlN8xFbVY6fKvt/Isat6uFbVkijAypVP2LydSrpUEXDaPzX3PxaSI8OnViIvtsv1Kn1p1IeOBNsfKBzCynut8wPlow3a0SmkzSw9ZVper1O/v7+McbPaBBHH6NYVfZhmOfrL98WiwjIkkwHIWsgi6vR4FGHTiQ8Ti1Sh1LaBJZdlnKukTaFUOGWRtHXgXkQRNgXkFStGasRoBgJ/vir3FL9Q/NGmy/asBvyg08lvyZgDqeb9m6OsohocK3XGCFcbJhbybgxM0j4nz0FUejUNNHpeyzLpZWVx/BA2N9JZexBAhOMdOpgebi9kLSAXp7rh54Pf81p9MOkQH5BtSed/40tk3+97IMPZ4PivkAyGdsgQsE/oLnwVCauu0kVD7BJ/o4X0/x2kjqNTwq7V2pT3wfx+nUyHgrYyYKCkT5ACA+Jdg7jsKd+R3xVLxPsKh/C564WEDxSIHpfvitxGSBMSgVaW+xcKHCtiPalngQSVcu7hWBA2Jj7Zs3d31eSmIpK2Dvho7hMbMa6/wR7arl7889Zxw8vGiFbzXs3ZY50Z0I07tYV6DOMMATcG+saPxZTVKNJsIvJsr0EyVWidsKnj3lguh1aBgf5xJQDHmoJ0GERV6kw2IywMVG+Q/SyB/q98Zj/5GPERYXZ7g+xbR4493OByGWGrEorkRSK/YD5VVSlh05cPq0ImXouOHE7HDyS0iyCBvD/DzZHlyPdHFOj13KuE640FhtxosgZ4fycMYVPwzocI2zKR5VkWIQgFf69YwlZcIu8SSZqDBZRF0lZhluXd+cldFJjUyXuJ3+ZRtSfH4ZWunTypADmVnW0pdPxDhaXp2xAkxtKF5eypiN+WdycjbJmfZp2WJmMSqQizd/zKxg2PQBcdCWbpxTqoty0wE2MwZmmNH+gO3YfQJeQBZ3E6gVfr//zFMoPFBIVvHA/J2ThjgvvF0YlnhC2LtkTIlo73V3LvSKYOaWMA4x59SYV1fxB7AbViZT4mpYSNlD1yLlGUK+quzeX/uWpmMrQ/n20AkhdF2KTupZ1fSs8A8YqSgFCLQ2dOpy2jzM9qLbkHC/I797tBXUC+C88YnXdqMnLA+04/wZLiz1IKBmRmusBP3LBf2syGdTAhQhcw1Uo1y/KeWAZL+eLOR+ENCiC6mwyaT6khHirSv7NujBNFbvOcTuLPlt/5F6E6CpH+lVqaek0m9Ge64eQAWKpP6eV71KELwrZr/SkDAXwcPqxbE7ygnTFRiV+cgKlEsBThx5RZwOicz8kOKoliIMKPhRkNA+JdM3wKq2cir8FAmg2gdfcPcpERNsqxbFc6m5E2fE/agujm0rpra5V7+UdZGSDn4MtEZGo+/+3+XQsijgUq/Kzw4UAHrNeAkjGDTgamOB88gJZfSj5jCDp+bxChb/RodcnLzLQFgmEQiYZEfrPXyoaGc/eGAjOqkLpEzLX+o0vxvMMbJV6vC0BWd6/rFwyDC3meIP8Qpyq3BgJRSJP2kRk+C815JefxzmerDpC/opZmps/GMQLwMg6Ff+jmqZHMqWiVsCnLbTN36CBjHue/KxtJnxnczuoqOqTfYLYp3wmfjmx5e3n5nwjCH+fOYXkZ4oT/Gg/yW5xPYbXaUFzan7qAgzwYoHgpX67/06468zODZUbY+L14wYLh+tJmCCez/33dSEvDifJdrq65zngG3y3kZ8WgOu4IWyGAIkUHDV8oltnpsG+X3/zFlprEhI5OPIUwhkB7WA2gfXd20M9QbyphY/wgVVWSbI7K9dBvEF3XRGC4DWAJJ7NIV+LJho6hy5H0Ufl8tVjE6eNxz3nBef9UpL520s/4O56rY9l+gWozNwbGmUxL829aB5M/5GleVyiDhNi+/TDatG1hI8ddag69iQAeBPSMWGbdeKIsJTk/mOf9Efk8Ir+ffNf75TvzIEOosMwwYBLgsXbEEkM0YZO6fid1MqBm5uc1I8RMWa45xQ1LM9D+EYRthleV/4hsvLz5ZxffBXwYJroTMvco74ORYWm5N0thqRyDNiVD2krfg29UyCcvBgzeZ9eflgaVmcH/cWqD4plYJ1ag6yInQU3Be4HVIdUnrJHOoQbhfFit4Lyjr0qtowcQfEbAxFN9vKahfSBYm5E13GMOke3SgN8ZPtb4QDNG76379pV9v5ZzRwix46etK2dY0RifMAow6X+7KweTjo2lHKnMzuhyNaZtwjZelkO7AppG+HKtMIhRgQ1wnxuZvJloy2OKS0Ty/01EjDk/YwaIzd6gCuVV9yHFwgYgkBlhyxJRl1qBIHPSBiJGs6iyDTSi569aDwQOP73ie8AsbTcpnxKkMC5RIUUCGIzbEEfuB7CQNiVrgGWV1gmbAuvV1Abl0OrriwWqJpK2Cr3oHHLdc6Q8/Qw6bSs1qSMBLFsdY/JO4x/yzGANzvxvmcisVTW5VJmifaQc+oMZSTtO/r8/4FbA+5ot12+Z289Ydo9svCf4s5M2DpcqfPbx5UY6iiVXXGg+3/jLVaA1wqaq4P1Q6R50QNow918/1g3pFepvggXmEN1FVCgabA8Gzr1ghk9qfrzuggBcKvt2qfABSiVsSAIQ/ZZZwmKW7SB52XOJ3yK+ebxo8wTOxXcJi9pZk8ynhQ4qRNgg6EdEypmMNRBLxkJUZqn5o56DTwoWq2Lwwco4EQ+NVjNvA9NlY6B4c2K5TboU4QygLJK2Dk11DmeBQCV8X53vN7GapEqMVIGAMSwmLH1+yaJABx+qq0d/xMrNsXk3nBzop2erBsSuBMh5J0v9SFIx2Yf/nC3/r1h4LiBk+XGGIMPLnZe2ymdOwjhDhoODnM+YgnUag8A1sh/C95G29SzbtLBhrUhN8DtRwUx/3BM2BZ34Ibn/6ZxHETYgD+cJ8qCyPLxf7lwe8IND57v6LAfF+tFdYukmCxSJWbZjOYrOOotGXTVwDh0CkZ2XdO00OqAopvPKUBspNSjIWYi2ze0mipvBGkJ6a+ZjIuehuF/MLZmlqjretYycxlOUrlMO8ztvAb6t7TaV4G7n39fXJ5bbMVXnsAgdMG+WephQ4WvKb8REq+kYhTUNH9zPd0TCDS1Dfvv3O88jUCSYX3ezbH104TxE3d+v/94hv+/diZdCKJpAoLm1Hp6ze7ODqjeaH2eIwD5nVC3+XCZTn1J3HfzfsskGQVuMT1uVEM5GaJOwTW2xrvGOCRMeLg/bE/LQkU5pCd21jZp8y5yyD3T+Zdte/z9ohk9hFQp3TrWwAQhkPrK3ctkO6Q8dBHYoHGozEnBcY2h0Oq88RkVKDTB4NiBsDNb8rgzWz5ecF0oGTqqqEzp6FrhmKmED3P++EDbcF2b4RO0hZ+wqENxBGrbpLbQB0sf3vU0nf1haWP5i5eKdLpxqCp+hn8qGJAM+fw+axub4gPzGizjfh/OcL144zBhTnESC/GpAsu6Z+kMjmJ1Zhfd0OcKmoP/Ixhna9mlXAVUlWF4+nu+G/b4R7H9U9n9Yjt+Q2s4QWiFs0iB8D97ZRl0TBNPHugEtg8EmI1yk+8LcGxSSVWvCVOd9itbX3Scpabu0cHoTwpZPIQJ20DDtqtk97YewdRUJOBFQ5mc1K1JqnGhU4V/yngh/Kqzf+KsVHexJf4T/Zc9SGUVIm56U+8jSyrKJRXFmnkfKv9B2m0rAu5JK2ACD1PQ2G6LLT1e63KCs0dxYRljNwbrxh7aXnQzdgufZ+aV3ljyZOOXdEzIBaCzSCECHxMeXyH1uGhSFz+QReu0PSJteWXCDoQ2QfkTXl2EZdagmVZX2kbvIueiTZv0LhPN62UdgzuG9+ra3ZWGb7MEGeRD19LWxbkTLwIESR81M7oLOuVT5X8P2t3I+aIEBkJcCH7ffyrHbc6fmCVuUz9jQ6BQi2bLdfRXFZkWFyXZjicXFUO5nxW9EBOY1/W5QKrQzrHV+h/zIM4RExlaBw8z2WydsCshQKmGj0ycg4qL2mzMacm8ekXvDEk7qBHwrKde5tIFG4E04TcSJjoJfGgFfxckSAtD0MVdHLGHPm/vcyNdYrjFTJ1Asr86pfx/KHc/GmcwKx5gXFYAlZS+Uslj5saotorsxcqBZentZuRj0TNhUe23b2hMHE/i4/M75H50HitlbL+HlzA4OmmjLa/J9npHfmYjJNXXXhsx0q8KXVceNh5SZCuv6PGvXyb715NjX9bQmFjZQVOhnkC0lbEM+I4XpLVWgxs+Kzqpnwqa6SaSMgcQTKg85ZLbN7wORhijQqX2zF3+oSGBRDBG2baWdB3fk6J/l6E319eX+94WwKXi/Tkgsg9WLgfi69ptjGK8o8UvLkM888kl552LT4eWtVNQ5s2HzGJveq59ZvnyocJz2ZIQtKQBryOfoRd8Sfzn8aB9ugxe0YWEjn1wo4m5QwA3Gv4G0EbB4nBj/n26/HMqll9IBBUVkokgw1dIBLZVwLaILv9pSuwcNPLwZYSPaEpP258pPn/XQ/n6GT2H1DedFdSHDt8/wKawwLycFHeTqnaEzmOxlWwNl+z4M8hMdZX5W68j9fZPc3183qVTKEoQDqcZSt3DN6RCFp6XMGfL3wg7lcVgaRw6gKILZmaM/92+Gz9G7fu3JI7GqlHublH+67TaVAHJO8EVqGi9+YyNshlkgwtl5UfX8O4YbClYmxhOWCzNR8pT8xXmdU8bqxxo2Ma/DV+wHeF9/JN/hUfmIbxorOWTBKfq6lUINGtMati2INgjbIC2HMivGQf4x3TB5/iDWTK8M+Ne6wYqPIeTXeWHRUHRhHiyDfrxhu8cDcErHUTOzQNI5VxI2oNY5BihmM7wUkPu7NYy/qYUN4A+HL9sVziu/G1nrERV+VpnmXaXjbRGqlYRMQ927UwTyMUh0fERlYZ5ILF8LXbaHXOwdONyloz+DUiphgzixlPTJ9pszGhBD9cMJBWZUYX2kfcztwABy7xgRv0zaefZn+6XhN+b8e86YkJK/OO+3NkW2yxo2Me+XW2b9os3L62f6hWjC1gV6ImzMuuXPui21pQlg6zwI050nBN9q24cCUT35nlOcJwY7lpwGU9+6j3pJfQdyFwXZhGjdqiGfVJflUZYtsaohxIuDeN7fKOl3kzohj59JKWOIQpmfFQQ9irCpYzgd8fZ159aA2fPXpb4d5PfugkDxXUOErUtH/2KO3lhw//tC2BQMVKmEDbcS+odz22+OYdCgfmkvqxlzcQE4IzRO5GSadnd+Usj4elrEpafnPm9EOxpa4vPyNWWTDKKmsfbzXbeQa71mLINcerWwcYP7rb1GYnFMql+S7QEkCbq+oArIMktgibQYZsyMYP2CoN5ERSabALJZf5Svi9yfb2kgAgMvpvLF3cgw7s7zsBmiUOZntaz8fktghasqLOfgmwYpWaSl9kDwb5R6t+6AtBFcwGTrHYX9nTn6q28nATu7JBZ9J/5ABAW03aYS4DCN9lRqqiqsEEbYJjDUN2uq835p35b/NykzVkTIqzAx2F0/8+zUEjYVWs4CY1i1aSpUv2Luc9CKz7gu18K4gDYgkyxcwMYsAKtXwpba6TQFS1/X6/bYWDj1q54XD0k+/Q1Lp+v00bdkrMGDmxfWZNYf7Zws9+kelfyA+P1P4bARtgFAjZ8Vv3fpsr86GPOM1Pm0MsmBKGVivQSlvKHifGa310r9q0r7vlNTdzToR6ROnsXjAoe7dPTnmk36Tu5/XwibRtIyKd46sejyUu5d+P900S7DQACSlQnErud8RpudG47LrIzNdH6CtyQTPqnnuxHlLnTe8gWOREcyNiAAyPkLuGE9N/hF1TVxvyEwke+dKtLbKhoTNvnCLJss2WJbimB9mVkeS5EPjHXkpQYkvCW3a6ZsRDxOmgTCKqyJT8K+umvxGT5v6rcS6rhWBTGLeRuNsA0OyvysULQ/MuQvKPvJp4cjfxlZw8cT6x3pgX4ZKM9EiBQvLKOGnN0RTL1RO/Q2lyQgT9MC1+zS0Z9I2Gedd2ROwXbSpkM6DMQogucglbABiOXRtWcZxisy3pBN3llpYUmxLKNNKXKTpux5YaIUQ9iYTB0qG25ZWPXpO+rSFOaBJS/zx/5MlQ+0HCNjxhcT6u4MvVjYPlx/SiNgxUKC4Qq5UX9so8Ic2SJ09+3OOzUTDcrDBhGENZ+bjxgNgPQVC+jnx2XbWM5/ro32jTPwcu2b+5/OOZqwgSGf8Jl7n72kmKMbJY82dIIyPytkOKY4TzhmQ37LVzgflDJfoC78FhGM/HbVBQmDd54QMkFD929U1JZgUecFnPcNHGsEfGvkmoTzr1I41Jmj/9Bwjt5DE4vyzhDB2pOWUwLoF5E9KsoxVAEyOW/tWYbxjJfrX4LOSI7OuEpGm+fk2T61QX15woZ8xsfqrGW64kVWnSwqmRyhT8v+m+ouJucd5YazEaAeMW6W8BsRNjUnth0dyiAAQ767V2uatA8yRmQa0R0s08DAqzqR9fScqSX10XlnOQaZdX60H75zgwj1RUMeJfM/y3RNajGbAAAgAElEQVSrkmb9cj4RuPg3fKtOQdrQX9T4WdHR3V/Yh1ZRUf4Gi+k+UldSBJec/2WNLkUeJ5TT8qNy/OKWI0cZMIqEDXTp6E8/kkrYAG3qC2HLRfntE3E6S7V8py9Iud912zLDGCPjDUzo8EvGFxTL+inyvPxGfv8rUiqT838s5Xh+GKuxmGEcuSei3PWqNrC/G9b5ZJkUTbc/F8+XYxhrIJRb6i6e0627FntuE8mETckQ5sHUKKcyoNMyTW7ao00rkDbhmIxGGMs4U5xn/KkaQrtKPbdIO24JHCPXGA6OH5Ljlzdt5wQCA1xGYBlUue9fSq1E7uXFbTbK0CrK/KxIVbVPNmHRSPHDCuf8yXl3gSTLawZ1KqZThbQV+yiCIZjYrdOk7hLgG0vqmFcU9nfm6D/kcw8iT5Ci8wg2lXJzt7X6EAGegzLCxoQLknaVtOcnfWqPYeyRWdjmVrKFJifjOO/qRZrR5s7EOnmOsoTuTEpqCZuCpVACYxij6RvIRsCkjkkNVntcq1AlWEO3zHcaV4fNhurT2A0UkggbTr/Oh7mm+l6EgGPz0U07dR0oiNhAjHOKG93ZNgGWghGEDW0Y55dihibpEmgIRMngqJ2RYl6wZMJmGGiU+Vm91vn37lr9n7yT+ewguBVs1vS9ziDlkfPAujUtcHhtFV9uJQUcApdSHwPMFoHDXTr6M0jFyBjkweCEX9kl7TcnCH7HfCQtRBHfYtr+4Fj7FhvikROGJ8CH93TmULMcwRlvINqf9+deqfsA52WWIHNYvtZO7APgFZ92ifIZ6nuGXiNuSp9y3tJHH7WjC8tw8b0xFBw5FM5TOtCIImz6QzOLPjG2TAVYymCN+supBXUplnB7pCVWdqMjDXsFEU4rSdseznaokF9I/X3SIuD30+9Zv6FjqJ8VvmRF6xmAxBA8woy26BpxgpSd3lIz8FfbwY2Uf8lAarI2c/ZCQEKErUtHf+4v37FJqqq+EDZ1CmdZm/6We3T7eFpCmuwgA4zzfo+8s2im5v0R/6P9+KfkN70jodpRHEDKf1YDj7B4seJ1h0Z1R0ULs4wu5xO0tKmWx8J+ZWyDhnz+zkzTjfcY6ZHMEsi7i9sN3/GSCKmRgUUt+dLlRl7YbXq8FlEkOPtdWhWREbg+N30T2T7k/IPXVsL6MuDI+HDtWYa83w8WFnwZLh275qRDU6dsKNuve7UITVDwG4cI23o6ecLyvGBuPx1hE6fjIOQ3eVGuM815YlMEqvrvRpS5pcthYSOVTDFwovGSfx2YDMp3wJKZKj6+mpRbuF8Dj1zn5H5cx9Au5Blh9QmrU2jCA5goII7M84RMxj41gXcZMiJUHMfpK/ATg3QRNDQro43U+Wxkk6/SsoBJSTRhA0M+FRT9z6k6meTdxdj0uz5GVneKSvIjX3oR55cIl+7hGkR7YCr9RIpyOB2S8+vSMOYqjaZUzHQ+hyAPVkiCYCu59jsmk1xHQ+D3gzQHSyL4C4wb3aUZwwmJkZCgYyGyqIl8wbgAxLRM2LIK6mdFiH3x/affQDSzKKpKLt1/NGxmGXjOPuG8D2kedMQfcX6C1TOUHHKtjwYO86x0teTPIJVK2LCasNxzUvvNMYx3yHPMBJoIzrwPKhIcCE8TrY2PKRMuDCCZLyhj7Uv0bx0y3jCCsKlVHov4A85buBjD71L3hZixn3eM8xiX15RyCyWQvRHQKNMJ58JUSth0UGMg7oUs4fRHROXjsQX4cZ3Xc0FZuM0sCqyR4zP3M70O1pWpzovv5QMoMsfFPVq89oSD+v1geibK8/dj3Z4YaMAMnUlxxkkqonnHo09DGViidt4qDtmArDVNIYeVLTRho948Sf+PG07k3Bp0EMDPKxSgspNKALzY0uVof4iwdbnkTwAXfkRzJpZjicsIm2EElKyx9Lem7oK0IJlxVWDSdoacz0T1cuefv93k/89ECNeWWdiyCHNWxFixQEoLrdbbZd96dUvpQz5VFf6RjL1ZqqrWLPYTAUHCJjcN5o3V4dUN6+WHOVa2M2PUh9VHDkdm/FLeX3N6E+AgvWPeQVYfXta9f+B8AETeWkDEKOv6P+2gLRMGDSKBxhq/ceHoYQJWIDcX9rc57WOGz9nKzJpOMwsG+K/sf3NIsDYCZX5WzKAXy/3/SIdyDplD8msL+7GOMrGr1V6KBP485DxctLC/M0d/HKvlt4G07ZRY9N2IDat+ncGQAU2xjKzxPG9W9V7KMcSoGa/PlG1qHVnTpcasDw0JaDMZ3tGN7GcJVsTndasIPoDFOTOW8E4YYcthFGHTdW+0d+ZoWOfXZdstZklRiRrOhZC71PD2FBxVFs0k+7+BersbmdiaGcQ0l96JGgYY6kBNh3B84DAWo3FP2JxfPly+sI8lNJYqkju/Gj+ruXOfO/MB1Fk7xDFk/eIdbYWw5VTXjw0c7tLRn2s26WtokxE2wywQMOeGBe0xNmwYYxUm4EDK3h1jXHEjOcN/9bpMnAgE5HlcMVTIeYPM+a5+yRX+gOQG4vakqlqmZc3FcY0RhE1uzlquOVnjx5sm20mRVjWWPhlAVmhwrRT8fqg+vQyzEh6kd+X2ER32iWwJ1TBhUJQkybDKjO5SEfUTENIiYQO9zFZj/Kx+3LDuWBDQEiJsGzJgtLgsD3k6xo1+Prp09MfCT17iNyWWyyJYYxzFDeMU8hu/1Xny9bmaU/OpoQ5IWcKPJGvg5bnPS0jbbnXeFy7PGbgukyj6DXzFM3eGPWb4bAihCVHWjmzSdIzuggQaYVPMJmxqykTdvAlZwwdj25jQYJZmnPcb+2CD6+SBczNJW3GenLvivFoBXTo8aReDWT7KEdMvSuR79dJIw2BBJUm+4byZPg+ek6Rk9v2AtJV3lEkNJAxBaKIYcVVAyZvlOyxbX8kpe7N8yPv18kJVvcxWY/ysftOg3mggrC3tx2fuXYVD9Ff0Jee3dJ2n5Doot69UONSZo//QcKqq1FyM+BcTwZoiyWAYR5Dn4nLnScv/yOeHy5YstZ/YUP/Fb61xknL1g3t1ySQob+RZOff533rNovTLdCbCzitEgGOUtH22ogkQtnX073UV5006zLr5+mNzo6uITxkQt1tffoCHqk5SPRhSSCCGmepgmwcPI0EBN6iTIm2f6ryVrBi1BuZDZFfO/XVNvXSYKKjnw/qnIisgZTsdjAx9B896kbABOokxJ2zaYeKLBhEhbVrde/k3KcOM9tMQMvmMSvjGgfMazVYj/az6kaqNDjyUKorv1Qphy12nSNhAl47+PJPJybOdb5MRtgkAHcvmGBqZ9hC/00xvtCoxOsLGmc/5QynSWXptJqxr6DWQaOJ53C9wanEi+JgbTkn2fEn1WMsWccNCtudqNoQbQidr1oyVQ8cmOzK2DJFq4uyPGXXrCLIGw+ZHDeXrSwHkcNX8MqUuB1ws1+DBJiw4FFnK4FeZBknJHx31/rndEEAsbNN6bLdhsEBHcY7zwQZYjiAjPJ/3jWWj0BVz/vnD36zoYF8FOmo62p3UUkNKpxBh216OH56w/JFHnZ9V2yLWIbCcDaEuWs1XRLSzxSAhZvU4YRdXGzpz9FeijbjnkolFN5Nycw0Fcicaxgd0dYv0X0jlENzyYO4w/VJmnapKjP7G3Oc640T+2vQ5vNeQqYVzh8pyROctbJfJ8d3qrqHLnPjWETWKKxR9xVWyD320r8a21SA3X2fzH29Y/hS54ZU5vzRsGLLUxHpXxPllPmWyH5E+OtlQQuWdXA1hU+BUvH9h315S7ykd6EsZxgjId8zwaY9YUr95KCIFSpfQCQ2RmESqpubAzYOykL3tS45HJ1YOoM7Pqo33uxLyO82Ue8VgtnrhULacPa2l6/x+hk9VtXngMNfpytEfUvypyHOxZrD8fZWRtXEP3tls3BkhvTEUnxg9P7koWsFGQCV/yFCyoys31CA6+wHntdvyyBO2aN9J1TlEBgrjDlHYfIdXVZcyFMHNZyb++gZlsWhVLh/JD4RJFXHVXgahPL5ec5z2kBHhdYX9UQ7DKhTKktEyud34iTAAXpbaWMPgQn7r0NJaX6FuAoc4H7UaWs5viqr3DUtcMmGL8LN6Y8n+toHFoUjYANbF48qiwRvgchcmbDvKdT7e0QSOSFiyCpRZK7kmAyj34G4LNpgwyP/eIUX+mMToeWHat9RcD+v9mYXrYt1lwoDv2Tm6j76iSNjyZDBpXFftTiRH/tWhBNCEBoRtjYZlL6oSrJQfhuUmHPnrflQ6nSedX8occtViuZWWEGnPn+S65zkvbZAHDyYP+ok1bQFY2c4t7GNZ1AiboTXIc4qaNxaS9SNOR9CXQAk6VSwrLOMyS8ZvhdQy70649OYzIhMrB1DlZ/WOkv1tg3yBIX9VotHwO6t0z0gAFjbudVE4nFyMWERaT8OGTp78NiwRrZ3bDQHFqshy8PUp2WIM4wb5MTKUkYQl+rrE6Hl3gOXwSauQsnpGjk93vt9gEnaN7CMDAv0S7xUTSPonBMXnKTxzeQtbshtEhC+5oQLc/KaZDOo6Rh482HqZ5YBjECiWOckBxsNC+hk65CVKyhQtZyGgpYWuWtEsvLOLI2xXOC/7kA8+ICn8stLO70SUNxgqIc8S7xz+cmXPOWAyBKEjn96DAV+SfH2I2OLWgLNw3QQpObFyhho/q17S16W04QVpAxlYQrmNmZS1Qti433Id7lHIxeI4OfaFgnN4KeRconv/ESkRhJUDwvaUfr6ayObYdhvGJfLEZxRhk9//t+ikOS+GHXx/dRk/E32mfyGy/JsV12Q59LdFf7hCtgHGbt6zi3KnNLawGXoHhO1XXVSsjoaYbrcLHOahXKcYrKDr9XRWsP2FQtVGXBehT/KfFjv0d8r+FYZqknzjD4L+mvOzeGbYmITRmolOMi3laTuDJy/PA1LnF2PLGiY2mB07H/5eRtaYFTNpQOw56t0c8qnfttF353LZ3lxTBGKTTNgUZX5Wy85omLO0YRtChA1H6QNbbAM5kA9yo63+3F+WjXavq0Dag6Aok0jI90cirkm0L1FyD7e4vGvoA1Sy6r3yuxWXEetQZ2EDWLc30c9lidEJust84XDyLyVs0saqPJu8X1m2Aa6VJ2x5C5sRtj6Dm09Hwo+cevPRfPlKzTl0PiHCdkFZZCmhwUSnuLD+SmyUKcuaoQ6dlD21iuzShvNUq+t7sRF1GhbN+vzesm3qhmciB8ixM6Se0EzdMPnA4L1syTEEJ3eM0TMMQcrdJ88aem2Uf2/FqWvJeQvGEsICyvysiFQlFH96gzpTcZds+MDMX9iPVZx+6ZY2LqJBDtS1VeDwh2f4lD6HhAiiHMMKiZ/kprprZ9l3TIX0QXZNAgjaWtY19AFK1JhkTXFeL20X+R2vSqiizocNYFWuS4x+uRsmbPh0Hs/yZ0I7MuTH2TcVlld7WhI19IaXyQ/xTaIgnc/jmYJ9pdxtUn56xTks+0B4ijPU22vqxiTLsmRRJJPggTnlmn+tKX+v8xGAby3sZwZ+UMwMPHb5U61pEEHCmxcrOe0QOe8pqfOCmDoNExPyDDDwl0Vw4hYwRZ6R7/dyDWbOch0iyUhyXyYRwfuIH9bpDeoP+VllIIBpemqdDdrAciUTzX0Dh7EItELYFJBTlqBCE1quv560BQvEE3rOknp+cXJJRBzSDUX/WsM4h74TM+TjWrqLHNU/lf0PR1ZRa2EbikiMzpgl52BE4f1nOfMsF55slELKk0IqS92Hf/luBUsvhoiZzk/cLk+p29A7ZrFl+UGOlB8K/wo6p9iIUX44pDRIM3F2KABB5RMIgS+mn6qMENHlVJx6i6l0eAhJkVPZISMaKOWR8SjmjMQHrucZuIZFE6LMS8NLGjPTQCzwaWnbl3u5tmF8QkUxyyQbmNRs0StZy6DvHc85rgVl7zPEJpmwKbAehAjbNqrzliTa2RAs24QI20bShnm5B21chOVmjY7doeQUNLROi6zuI2r1aKKDZxhsHOh8dCaEh3HqZvmt3x9p4ar0YcshJjE6KzmPOj8+b6kRzadEtIE+CqMD6a8yK9phUvbBwmn0KYvacv3YYLZ5U36AS2b4BMswctbK6ZDrnPyJBGUQOlhFZ1lDf6hgwYKgFAnbfK4ezKB50IpkiFD7GMKFNQurYVHrZYfI8iOg0TMba3n0aVJlGHiBbiKsuQvhTcPAA9eAt5ccO12eia+1eTGd9dOp4y8Xsg4tJceXQsqmQfWksCO1zKsL+7FoE7X6QIM6k4AvqrQfX6/FC4fok8gQ0aY1G+kVJopN5I8y/Fa2XY2sjS/ocid9PmTswLLfT2VvmMBjfcYtAZmbW2TfahHBKTE+bKA2Mbr8/13Zz7iXTcZOlv9J33h02cqUHKdfYqzdOrebicVZxXP75KNqKMGI5O9DPv/XrMgk9clC+RgT/zv0M9EnkLhXaFl0gXgISN1E3rHQzJrlyWMK+6izUlVeQ49xmiymqNgsxrlZfeF44Hh4/6XtYKZ8a1W5PGaMTtfRqzgoDud36Ev8kx7rGjfQqEgIC/fxgDL/xQmOD5fsZym0k3RHWHPl3uMzV+bszu9xWIN6/6y+XSGrE3V2TtgU9FVFKzqAqLZG2HSZmTqZkFaKkgaAJYJ+h8H+t221ydA95Dfn3cgbDViK3LvsfAiRlMHYwVIopAo/0itk3wdrLFJRFjZdeULe5WjdFUw1J+edMcMnjM/82bD+basGGaxvjNUYMpjskPpubTfstsT16aPrEs0bxgAvKzugD9hM3XoBpAtH2rly+3DOH8XeA8B5ukjYcLpkjf7OiPJ05oTH354i1DejPF1HG4C83Kuk7Rct1z0wUIskDtd0Khu44WeN/8cFYVMtwTkz2Zke6mG2HRJ7BZegH9hL/TXI5D6KDvpgB10yaZqqKkTYtpY69+1IWDbUBnxdixbEVaQNi7Yph6Hkdzu9ZoxCO/0nk9JjE3yZDIMFrGqQKX5LnjGy3pC4PDRJmAU59hs5hxUY+jhWkrBaTXPVvovZ8/vfiHeRZdGMsJWmmpN9BLshFM9kkH6MLAmH1NQ9Xbb9pOyTNecZxgilhK0tqIMwZuJNc7vXiQwegJSFtNM2dRGETQeNKMHbnBWoKl1HW2D2A2lbfWjiJpYnyjYUqfhBlV4oFV0eS6hVFQFWiCWSDHSQB/RYbZY/L4RgAuS2oLplDDDnBA4v6LwP5r0NqqYM0gDFDAdYoXk/r29QZxLkuz2t0dyrFg7xG/IeV2ZiaXA9/JJ4plluYlAO/aYMkiwZXyznz2jz+oa+IxsfsRjznBMEd5yStgvLCqk8FT7OuANBlo4hKEH2h5QPQPYcxQTD/UTqQukANyNIGEv1d5ec+2m1hDNpw00gtEKEIQPDyCUBfzXDgKFzwqagc88TNnxf8Acre4AzfFc2nDaLqTbWaaNROSsQnTsdcOpyRy/AHH2PtGENeVH+2Mfr9gssH4UIWya9MFDadPI7YAFmBoplNe9rtp0cO3SoQrg2AmUTACzP3+6h3lgwuBzuwvpsENNkwib3498aqXlg4DD3sHPCpoBQFwlb1oZWCRuQ7/0j5xXguZdY/yG9uIKg4E5k+c/MIXvCIBsPSOWElZrVIvqJz8rv/7z8zqW+0PikyjlTnY+mZAJxGYF9Jf7L0YRNwTOf+YVnfqpl7cDKvKdcm2w9CNMv4vz4S9/D6tPMPgUJGVpAPwlbEVgvKgmbrtnjc1aMBltU9r+2yVKSWlBwjGagQqut86TVFUAd/kYi+nokBIMIlo7wXQw5vHPvB4qwOd9Z4vMxb2E/llf8PBppoynK5F6idf56wZBPvEwk49mBw1tEWrtDYOAIEbYNpM7X98lnCwsl1sNXFPYvPiNCKLspCOpw/SOlhh6hgtXIrfwFS2lksWx8nA9rqdSBCwDjEf5e18r/61cFC8mxL8g5uNTgB8cy+i0aOVrUP8z6yFjCxrhJLtAsVdVcqt9XCu1nZuhmGKfoC2FTEzFLBXl/sA8gjxFhXWJQyBM2lhDRcUuaxcq1sGjtrFvbfmm9AGshiup7jnVD2oT8rk+p6X7FwOEN5dh8vfqGtQklNQzAIQd9npleCFtZ5oF++jDiGsDSaHGCwkDG8s3VqRXKPfu26k8VM5AwkDAhO69BO1PbgIQJ1tyQ3hS/WyeEzTB+gMyL8+8azzqrNrGELbOwzfJZlGftS/h8Oi+nwerMrerWUirHI8c+JecsIh8/6nz2ni/K/1M0wC9DkoUNf2ypA/FoVoewlkFEr4j8ToZxjH5Z2ABWtnwql2w5slIRWh7ORzQyhqVRZjePxJpwpRyO1ll0Ytd+ab1gDyJi5Xu1nlB6jMFvGyJsmfTCoEUiQVpChG3TyMlFGeYq2d+3pXCN7CSdzX6BwyyrJBM2Bb/xyYH9vHOdEzYFbQ8Rtkwoe6JZrw0JUFJP+jYi/pdOkLPJxsfZwu9S7jQpj8WcCTYBcHfJ/6vI/p9X1IPBgUkbbkCMQ0ho7ZhbOs8sbCnPKe/d7CwazgjbpMBYEjawkashbEAe7J1iL6KRfYRW8xD32y+tF5yDSvUEixzNTPdzBI7xmw4aYcOBPUugnAczbAhBU0Jd9p79u2F9TUH7Q4SNIKA3ybP36wZ1MpkiMKjogP9+rNp9kq8hAAmpgqJuJBM2+oDU3I6GiQfGmTX0c6ycTfbeFg0EELBFnHeVwGqGL/KqZUoEqtFGhhOCF/Dr5fMP3HBAXeqSKMCqnKWqWm3QViwM3aCfhI0Qdx78fMe+UhsV5/zSCB7AL63ohzQeMKfzPlQTJueodCC/V9P9ZoHDKyPYKOf8rN/tKkNO56ioGwjo5JsStrKOeM6G9TUCIpvy/VgSWrpwCAsCg8inG9SJXiID0ZqBw9yz0L1sFWgy6nL2XiVtMMJmuNF5iy8rO7FyNtlkfwRhU+UDVgiY4L3HeWd+lkvXLvMFlf1/keNY2JB4wSXnePn/Bxq4kFnaognbkE9VhW8c0fafN7I2OdA3wqaDN2bp5XO7F5oxMrFsEtQvDZKGtaZoFRlvoPN4ZKwb0QGY2YYIGySb3+24/janFlmwRBGrI0bZ0AJaliYpJuNH28BJv0jYAMQmmbApuGchwraj3LNj+xQ1yXMWImxEdM6DvEkf2mDoGPJbMrlA6JXn9XnZjohR38edQcpC3CFasXI2ZRa2rD5WiIgcRfKDqM0bZN9mZUvwWLBn+JRxZCzAqHCl/I/LSGZpT8oigH9cyvmG8Y9+WtgAL0hG2PDfuSO1M5cHnGUPHJp5YUP+UeMRdAi7y72YiFFnOOtnpvsiGNCPHyQZBNU5ohMuPltYhpkchPy16vB8yf6xCH5h+fCTgf3LyPdessqBugKZ9aIoKIvaO0nQv96gzlTwm/3UjY7IxaKC1f2iPrTB0D2Y4B2V+38NBI3luf1pRFlI/Qf1c4ycTWZhK7PEoVJAAEOW/YDl94uR8yjr0zTaFPcKpDjwbeXd+YoetrRPhkr0m7Bh/qUDZRB/MNYZWP3SmM3wkjFDCflEjVdg0t61QlRxXENN9xDRUBQsKc8gRoOmBI/FKDQZwCLYhLCVDSaLyb35nz7rILEkGvL3Any/j6VWiLyOWi+2DRzmne2csOlyNr/btMBhfI2MsE0M3ORGErblZCNaeR95Bur8oe9xfvKEVA9yGK9hqbLi/FEWNikDiYOY8VzjK12Uk9lFr1HqIyfX/KrUQ6o6goDIqvNWPWTBMYZK9JWwyYNKHrNHY85VvzRm55le2nj0S6sDM7Qt5b5U5lWdAGAgLZMtgSQMGmHL6xzlMSTP5XLyez2eWN9TJfuRGcAi1Le8spBD+Q68gxsEDuPbc0RDAslgGSJs20id+/cpswXPGSmA6DvQpbpJ2zW9D9c2tADVSyNFUzBhuuz/jpyDFXjJ3G4sVSwvIpG0TxkJU98zxJ7xFc7kbKpI3mzChn6a82MRqgP5NG9Y3+i/mZRllrZDNRvCGWUVy7GrVaMNa3fmy2oWNkMl+m1hq4U8xFhddnITwy+tCkTkIZg7KnnvBAQWlqedXyIrIpNeGJjOqqBzVATPZSphqzqfwJu+ETYFkgYhwob0AL5oTSYQeetFHky0cLa+qUGdSSCARX43/PDIHnFL2aBvGCzk/NJwOUBTDOtUVQQ5xDzz30Kc+fX6GevWCkRkQuwqymZJ0SFgVYQtm7DRbxX1/L6nZa/JoqvluljIsjR2pylpu6ascjl2omq08S6SEcGkOQyVGAjCJg/tAs7PzvuRx3MQQHqbD8gLO3OsG9IP5KIvjw4cZmmOJYZb+9uqWuR1jvIg4fJhpGZKqIvOnby2rwwcm+L631FX+fswiCUTtlyqqv0DhyG5nRM2bceEibKe6MBn0vlng35/odwhnsEqwkZfQlJziB5SGojSXuz85ICIzYelblKxnVv0JWOVR4790PmlyLXk84KBzAMZiuPjs3rta0p03Ehtt4jzQVZZOqrfybn3VHwX2v5/lh7KEIMxI2xEbjlvkibdB7P6l1aXmDDA2rTZJAzDhgCFCBuggx40wpbXOcqDyQUJl++KrUhlJ5ihrxE4vH4vkdIN8VzFsS2lPXs3tE7xG4cIG5ktXkekeIM6DRMI6P05LyHDO79MyWkrVUn+yP5n5fhXnc8SA/EicntZ561U5HfFr4w0bBCy3QJ9LVY2NNAYcxh/Ti9pRzY+EuXNUuh9VVIgqrdGfbQNwwMWuhtV7iOoANCP1HSGiYO+EjZ5cIkiw1GTFxarStFhc6IDSYVdcMQf64b0Gxp9SacVsqAivTAviuT9blcZNFiC32uPwGEGm2jCpmCWHSJsDGBETvdT0qVK4gJ/oM2dH/ySIPfssZz1Ig+ChIjOOz+1TsP4hzwTpE/imeK9YbJTNzmPkfxhcrCOft5Znr0D5DpraBnSRxHVjaXrCc0q8GCuLFayE/Qc2lRG2LIl0T9J+S/XtHkWmOjI9bDM45fLUiq+csuZ1Y8AACAASURBVCcgAZJolTcYRqFzwkYUnPPLPrwYhDOXpemZ6MAB9fBJbvqmkw0RNog7gSUX9rc5tWAmHiJsm8UkXC6AMP6TSo4xe+8nYat7BhkskwmbIrNeFMH7b4RtkkD7fbTO+N3xS3tNYhWQrSrChpzGZ5132N9OrneIEqKj1PpGBCaTobfIRlQmeXRPxKJFGin5HwIHwVtKPi8t+74buEY2Pr4kcKwUUtdvVKON787y6Q9SyhsMZeiMsMkDy+xiqm5vrTx5YoPB8WB5ac8e64YMAIi+xCk8lC6Mzm3QCBud+kzn/VLywGLA5OPy2Io0ui2U9grgF/exPua8LOqlFbGutOeN0p6qpdMyYL0g8q04yK1IDsZIvSzDOIX8xks4/y6zNPjmxOIQLixZPEO3VJ2omQM4B/83Al3Wd14uimNfkWMst+IbikM/Fj3I3xTZv5P6rBVTVYUIW9ZPFdOu1UKugaX5yNRyBkMVWiVsqlHDzIgE2kT9JM1MJiBY+sQcf/NYN2QQIPfht/KMYGnaJHB4FUi+nPN0v9tVhlywxFGBw3TylydWyRJrSOcMpXTuSb+ek9fXHKdfwOp3VmrFar34mhu9/Jstc01LrdMw+JDf/EDn34n3NihOVC/v2ecTJwmQrh31M9e+Izsg9TyvWQWIOGUCwdiErzRLpB9yXrD2XOcnLzvohKnoT9bIwmYwdIVWCJs87HM7T9JILJ06q5qoIJMDwQUPjHVDBgx0siHClg3oJ/S3ObWgvSHCxmz9zfL7/jKhLpYLy4RpD3b9I2yLR5zDAJhM2BR8z5C/3k5yz44bpMwWhmZQv7Tlcr5h+Kg1IWtfkjpC/UEMyBCApAZLn5syDpEyKjuoz9mpsn+6/L3Wees2k5XbnddZZPK4hZbHwFD0UzPCZhgotGVhg6xZXrNhMEvcoMQvYrKDzpJOde7AsYEjbPIb/liFZpcvHMpSVUU/91LXkyVprwAWxilyzvTGjY1HfmBlyZ6lqGL2kPdKe4ZIpdOgfiyJWC+KMiZvd1537qEGdRrGGAF/5Jfr0jnvc36JMQXrNM31qlGZ+Foip/EqbdOlgfMekfN45i9wXj4KAsYE6e+50/hORcLWeEnUYOgCbRG2N7ZUz0QAfkrrlYWkT3bkoi93DxxeXI6tIOcURSrHGgxGRcIGIJipE5VzXHkO3JPk+6/SpQVK6oeYTcntwkI43XnR0SIYxI5IvYYmxoaYb1M4hF/Pa1PrM4wtIO7OPws878UVlK1lu8SNXGLMI8sEgBVrSTcar9Q6Lm7YPN7NQ/QzbRxF2ICSSoITsMphOZ6z0NZQqirGR/7/YsO2GQytoi3C9qaW6hnvIBpovQohRoMHS2YhwgYYFAaNsCEIS5RvMVhiCenkl61QVQ8BsopPTSj4AOsTg86VjVoZB5af8qSJCQZWihBh21G+31E9pKqCsKFEz3LUNWVaVIbBg/zuOPITOFDnl8bxS5Sk5/PJZn5p15IJQI7t6sp9PqmjEWFjFSOXqmp10j3hR1lxPsnZv+H8O71U7hAEjmjW/Lu3l2x31OQbNRj6BrOwtQcGow1NHDQKOKXTqS4cOMYs+OA+RkzWQoMl0FHbOHAYghlN2DQjwDRXTspO51pIA6S3NAoHFv5n2R6rQyitFJIILHN9tcF18A9Cj+ruQfotDeXI6aWx1L+eixsfIElvld8Y8VqWHAkaujogZZHJcLw6UMdqpGjqIfMLk4NT3bCbQpl8ziwQwSnXw8qN/treuUOI7l6ZO++6hu0xGEohzx4TZp5T+kcmQ2T7Qdz5ftnOrFphaouwTVZttQwQkI0TdbkmLXLRl6GwdxIrE4p/e39bVQsGhRBhQ5Lj8ETFcr77Qc6rsxeBUzQpbTZuW7NP6sTBetXC7q+pLxDLPh8JFCNaNJmwKUkbtN/QUEDOL40BhKXJ2CVrJqYQmquUrPGb85wEnxX6Rn3GdgwczgKOPpnU+GHwPp3svHwH9VQSNm0P/mv7SJsYJCFvV5WkmzIYWoM8b1OdX62Zr3CIfh/r9NZyzhHyLJ4WKt8WYQvNmiYL7pVtc0s0nQwIUJlOEUskgzbYlwVL4A6A4npVvsARgIjJS0kOQZzvQ6rvZAEh+CIUndoImq+3KFzLM5s5WpPrM0TYNtdUVZZCZwJBrWk8XxCcWJ3MF51/D3h3sZz+M/GyeRmOInjnGxE2XFCUeJFF4d3y+X1k3Ygsy3Pflzy3hskNeS7JwHFyzWmMB0Q2/1yezeuLB42w9QbyTW4tN/bFsW7IeIPcsx/JQ0mn+r7A4U2aRo51BWbk0iYcqz8cOMxgE03YtD4i1xBTPrjklCPl+PNtCC6rCZ5ndYHCoetz/jnIz/zJjbawsEzKUtGDzjCRMEsj0tWTNQJg+O2xYt3QY/q4vAxHEb0GHEEG19XPvI9RhM1g6ALyLMOtWCnCL3JP5zP8hDLAlOEsArfUEjwbbRG2OuX0iQgcbLdpMMs0DINONkTYeo0c6woES4QI2+aBCLMYYGGc4sqdus8kx6r8baxdhhO28/5DxWtgMTs1+0cT1GNt2zpQDRZEI2zjEAW/tLPkd2ZFILPylrklACZLaJXhj/b/KuonanRFOefGurbo0jsBKGWTFIhWU8LGcivvHymw8IM91HwnDf0GQWjOB3ARsJP5BGPB3celycMwqWGJ9PL8zrYIWyjV0EQGncN2RtZ6BpFaOP6WpaoaNMKGryL+OkWrRCjCrBZYZuUFJ5ISbbZQ9gF8ez4h2/Jy3u5E28XWrb5Ju8l2ivNOrUV8VtPn5IEFJETY1tR2GMYBKvzSsI7dmzuVCUgZYeOd/HRoEkIeXec1z3bW60DEHiA4J6J5TNLKCNu2Us9BTYhWLlUVS7xMRtD8+1FqPQZDj0DipuibjPvLurn/kfw6z3m5G571o13YVWBUZLURtnTQKWxrs7feoeljsOpsFDjca+RY68hZJULaZAwUyXIcWC+kTtK5QZbKXAtIsYOAL3lYL6giblj6nA8UOEC2JUpOe9KFv0NZcMGykIC2gyAM7UJ+o3c7/xyW+aWhNTZXFhyl0ZJlbgkjJiG6xEPkKAMLFrv8swpB5Jk7t66Ncs0ncjIcRRBwhP/mbXX1lIDJH4TwPvO5NIwRmAQVCVs+WI1AnV3zblQaiPAO55dN88hHYM+CEbY04HBrZK1d0MGGCBvWJQaHlHX/foD2hsjOWvJyLSTPxrOpFUqZh6Us94Dn6zUlp2HVwMp1lJxLsMLXnU9M/1fnXRIWc37gXU22V1RcDqHcTeSafw0ce8r56L+iRY420aH8OOb7GPoH1UuDLGHtChGvPCBZkLArcvvK3BLAzlI/5J73kCWeKvkmrl9L2HLXPLXkGPU0ImyWWcag1uW1nH+OHpJn4oI+N4Elf57tUDAZFu4PF33eVerpWOelkPLIZGpmByoYYYsHiYW3tmXQ1kHnHHJ2B1gKBoqwqVXicfm4XOEQLyiDWjAcO6Le6VIvvmL4my1YcSrv7Oq6pYI0UxuVWS1VbgXB03UDhyGERtgGAPIbQdARQGZQwrE5th9nKaZoeapyS+B5fDyy7tfjbxkZlIBQcybDUcTGgxZwZBh8yDPzTvkz1Y3MxsEKQ2PCJnW+ROtYTuvk3WFC/mjAnWQWVCSapc71Aoe/UTJRBqw0hbRJ+T7tETZpHLP5iZ5rjZBxI2sdIBd9uVvg8Lvk2PJyzqP9blcNsBAUCRvg5WpE2AARcnxfrX+tpvUEQMDCZbIdGKEViOBpiLC9pcX2GBKhgwcixlkez1Au3hAgULP00mR7uBi8om4JZaLQdYBUIT2Am8CDsYExWKFzMhxFEHD0QdkubNAew+QFkkQHFfY1yoesgVr4nTEBD0ZR68T2aKn7rsBh3rUQYSsja1XapEPkwZXjXK8VC9tEl/Rg+WkzcmB2dQHN1YdGFiz+vZr3bjKBdf8QYQOQoEEjbJlVovj+LCW/5dK9LM2ophSWjT2c12IrZh9IBX5px0i934g8/+mS/fP32A5DbyBi84DIc5lY3un8wHFHhOxQmSh0CLiDMEgxuNzWQ7/IOx8ibABSaoTNkAKepyJhA4wfZYE1I6CWa/rc/WSbo+Z0ou7vlDJY8PYruEnh5w45m7NQ5m01dZZFbfMdjLBFgJRDG3WZS05+cEKAIWvZfURcLznh9jgHGmCh6EswcCH6pI3SYIkNA4d5uXrypVFLxYU642KmR07DtydUQbQeOUsvyWZmCXiuZH+VX5yhRahf2p8LGkzo6NURNqKNIV/XVaXIw1pXsIbhlhAShc7jEa37C1L2dzXtiEGWqqo4qLHs9Fdp4xy2omGIBf2cPDNY0oYKhwjoqiVsUhb/TNyeqvLmhoBlb0EpvyW+aNqWv2hWj50K5y6HgHlZ2kEsgSXuNlk2nX+3Qdgmqv/aT2T7QFe+FPIDcN9IUbFf4dCBcuxzQxUJjCcaNPoSv5aPBw4zeGFevqO/raoFg1eIsO2AonUbUWrq73CGRofyEmN5I5IIfzICA3h/sXBA0AgYgJxBfh/v4fplZvuJ7vYwptDZPYML1iWe96nOz7gzYCnFf2ahkip2kd/8qor6KYcDM4PINOcJ0yxgJasQhQYXyjmhLBjFa2RioevI+cWctSMQGNSIHMVKck2TwB2Dwfnnh7RkRLOz5M77cHNlCTc7sp4JeChyOQab6HUPL7SlSNjw2SRAqEoMnXJFwgaZpO+/uw3CxmDBoPHKFuoaFBBJt14ZE+4V8oCwvITvx5qBw9xHiFxID2sig5crRNgAg9igEbayYAkCBvA/u3dUiYZQa8hjrj/q7S8p2T/Zlun7AukLVnGenKHHl7dw8czPJmwqOsv/h7sw6EtGEDYdiIgKhait7Yad/BlIigMZZcsI2yZV6cnk2Pv1GgxGb9B9V0ekh7pItuedz+P5RM25BkMdIDv0lTx7v0wox3gbImt/1DqJ3mTlgcAG3r+lAuceIs/89blnviyrB+9eFWHD3QY/6CI3o1zvhA0rgDQUJ1GW9ugQWNoigoIZP1YinJwx7WMRwNyIeu9WLhwhNAjASXf9rixccq+IOrlVtkUrTtsKPyZpw1e6aMMgQs3BWIhCJulN5djcg+TbJ235m7QJBesPBQ4z2LZG2PqMsuTfbSyDGUZjX+eJThHryPP1poLmHoNHGWEjaTR14a+GbxjPIBa74pIj2EjOnU/q/kNuH6LQM2VbJHD+m7TO2bID6pjNNRhI3hkoU5seSq7/Nb2uwdAz5Hl6xnmh8FnQZU4CBzaVbYOQv6VGl+4eqA6L204FMejHVJwZH87VCuezAkEu3A20LUywIF9Fv7r3oZdYEWX6nBz/SlZPDrOy6bQi6yEXQT+qLlk3xG2mbDcT9eB8uoZF2rh+i+AH3Tw1qiQWqrXF0l/ZoJgHucSWydbFJwmY5YcIG8tFkPxL+9ucWjCAhggbAqVzVoRwDzLeXLLfVOO7Ac98iLBlMjFnZDvkefq+PFdYopYJnI9OH1Z73p9Qrs48cKhm4nx+ru4sSu2okjI7yXF85JicY01jwCqzxoKB8z01THyoasUWbti1IOM4BNWE0qdhVS66e5CKbfOCD+ksqIGK1S/0CYvZadaDAMo5mfxRVSBE2XuWlSsSNiZeW7Slw5YEdRBk3RcHu7pojH6Bde9ddNbXOuT74qtGpFesZfE9zjucn9dFewYUiA6GzMGAF3DQCNt02ZjVFSUvWIqi07i63w1qASHCzLvxg343ZLxD3nncG95Vs9zHTB7XiwUCx+jYzyjsg+CFCBsICVAXwcoBxCxkAabusoGEJVsmTbGuLyyNIkMyaVYJDAMBnk/GiWJ+c8aPEGFbJ7Dv2hBZy6BSOMe70ULRTGCY0Jyg58Fz6DffUzgPP+ejK2RwsOJleXFHfIcxIWxAGvukNBoyUpZXrt84Qtp0Q9uVqn4SZtqypYwqHIczfmHpYsJCoy8ZSD4QODwqTcdYIxcs8bHAYQbbcUXYNBAm1IE9OkjL0YMMfd+xPjFAzPJLk31EQx5aMmP/ty6dhCJAl5FjS2JZy+2rUlIvA78dfRuErFQvDcuAXI9o0GKKHBA7sf6NtvGqBhHKBkNPoJ+SZ5jVvg8WDm0g+18XiJ5ePFBNjDsUupYsgRYjq9d3StgUjAEnF85ZxPk+ImgcUisePqa7FA6tMWaETYE1Bb+LsbayXSo3qSxVSmNo1BTJYIs3PhbzOZ+OKFZ/aSKAQSVE2Eal6RgQ0N4QYQv5IA06WDYIJYoPiUMacuC3lj97O0/Uimrl7GfCsT0T1UBxnqGyd5z6Zk/2VEmdSU1xyaSIvF7a7VUWgwIYYEKErQp/c94qwLW+PMncOAyDB57hImHL3AA+W9gf8vGsnQwpqSIQbofCISZZ+bzLTOjJ1lNcdmVCX7Wax3fIeAMTNnL6XjOmhE0d7Ajt3nYMmzHdeZ2rVqFr6cycN++xqr2YoefWxSc6CMjA33GuwLERaToGAfK7/EB+H/T6igl/eem3l+3T/W9VOjQHX2g5jI5nXFkKxwjMtI+uOE6w0aNynw+Tv5/JW7nk8+MlGlKA5ZMjChGaELwywkbQAQTv2oLDdBBS92u1DX/SXfRZLMPWyTXxXEx3nqTdmCtvMHQCAmWc9xvDN/jZiiVFgmN+60b7mDF+FAlbSOB2scgmIapfJGzUNY9ss1bFWBGSdkPMphTO20b2718hPI0sCVIhN+Ut1WNtYQMoBY8VYUNrbau2BRrVdwWTZshSlAo6TiyRm7ZQ18AjF305NXRYji3HANfnZtWBAbRI2ADWkXFB2AT7uHC6rVvlfv+s340Zb5B79CN5NsnIsXzFafQL+L3gnLxbQYA205AqAv00JDvyvmBYs8omNUwU768ia2r5xyE7iyTFin+afo/fynEGvE3KijtP0q4eJPcEw8SDPIeIyTPu8YyyhJjXIPy9agdOw/CTL0egCxIbzvdpeawo+xeT4z/N7cMH+V2F86ZENvGZkv3FFcOrA3VC6soCIZxO0EZNoAeBsCH0GdIr6Rp0eJu37R+mZA2NrrK0K02ADtJa0tb7W6xzkMEDPrXkGLOkQSNsmV9R8X0K+SANHKSNdIahHKgsbX2iz80Zz4C4VxG2DJChJ8hyknunIUH4xIQEiiFWswmbTmqYEO5aUj/nj1qmD+ml5c7P//5XuZGEDa00lnbML83QOZBwct5KzMrXvCWn4bqBmPOGcv6agUklY0iRsOFfyvN/XG4fAUFFwkYOUoKF6iLjQ+8qlueivy+kDH/9YsDOTq6EsJVhzAmbOm7jELt/Hy+LKfXDZVooTUE6Fed/gDbJWobTZvhE6P+tP3XcA1V3hA9DEhOk6ThskPxkKrRzIGrzjUGToiHtXtV5SZ5Q6qmzBp1sDhhilxMB1oJ75f5D9I/VpRMmryEx7S1VuDYvEwOpKiNsO+oy6n9VLy3LcPDukvOXVAmhLJqV54FJ9AN6HfNLM/QFKiTNe1QmL1QEEfp36crLn3P7v+W8Fuw7CucjT3N8bjmVKO2irA7EDhH3qTXXDukPPlX0F80FQmyTP0+2h2vqH4UxJ2wKZov9JGyfbjsiVH4QfJbo3GJC65sAuQU63Ss7qn9gkIu+DEXWIn/Acs6dXbZBs1HwIuO8uklElGTmV4R5nrZfM+jWCPmOzFDPcmGpBvzyjulvi8Y3dDnxHhefSJ0ZOgPD2lIOXxisAiHCFpKJqZrUQAZPZYLn6vXSMmBle0K/B6mqFjYNNUM/Ic/cFOf79aIkRx0gZfiGHpvtUF1B3pfjCufin7aiGyZLcI9zXEBCQ7N1BGVp1Pfzo4FDZRl5aAsR+Nc5P1Y8XOGDV4pBIWzfkI2cnfP04VrMGstSIDWChvJf7EZHprSNT2KNTIj4Gs/goS6TQoG4tk7YNFCEpSAGL/wPM0tJjGgvwRKQ9YG3RmDudz49ynolp5DLcYsKh1hDOXhuYwlbBogVy/xHOJ8VJjRg8UzOJmw6qWEZNRShDA5JuH6WmWY2jKwZ+gkkN5wnM8VnH18uop1xM0LQdmXnJ5JZ38ykhffi84FqeT+mudETFsaPWYRNrV8XutHyYkymrkfsXs4ZYQnT7AhXuNHC//T7nyv5ioxXC/bapw4EYVMtIkyTXRMeNIK262BAxUoxteU6Q8D8y4N1Yh+uNaZQnb4yVffN5NhcBRN4IyjZxgyf6WaFfCZqRXt1uapTq1+vkO+6tPw51Pno1bLQdZbC1u0qNdskAAML1tiiPhPAnSHk9wKYsX/G+QEqhLVLUlWVEbY64JfG0hN+af3IUWsYcBQmrGf32WeaFbY3FPZ9z/nxOu+6dJ+0Ey21FZyfHN1f5iaEX5ucC9lauXDog7L/wNykhPEUC/cbC+cxFnxVzoWcMaHinZ7ivNZaqP/EheSpwH6nnKNn3jEQhE0Bi+6SsGV+a8/VnpkA+TFJPdHP5dyPyTUvaft7DCjKVN2JHsLqdXnTiuUevt35jomtKq8rGDjR3ljM8Pn0SABOh7RKzemocm8s33Nm1+2aqNDlRNwtQvkJ6YPIeDLNhfXuQBmRDqWqerJEUqYMWO+wBJtfmmE25BliiRB/SNQasgkrK149ETaN8lzQ+YkKMhwvVpweUlTYMeRnLvuQ5ijKc5SBSU2RsM2v17tN6/sDAUDOT7iLnAgSu2fEdVg6rUo31QoGibDd13H958kPU7a+3AjyIzMQnt5mnREglJ+0GDEP0XhHlao7ROvylMrk96Iz2lbLruTifHvAoIr2joD6VeCjsZTzg/jq+rnMqpMHvpH7tmG1NMwiRCHCxnPMILasnrNGYr08t6FUVVWEjcHya3qe6aUZQmA8KQbKhQJdKqGrFQQxMZle23ldwazveVGOT+daUudDgeILBvaN6vdVkoZzUZWgP+eayOP8UOr9S6AO5D1YAStKbbAselv2j5QlAIgx9aLQdWtAoOHUtuXBQhgYwiZf9hm5YeiihVJF9Aoi3ZqkhiqFtDUzycYMhm1jN7n+uRM9gk9V3Zm5rB84PEWOvVnO+WVVHRq5u6Hzgx0+ZqFoyCpgFXnQDUDyc/XzYJmYDgpfCAZjfDkw1TNrbBKRytInAo631Z45iaB+KkfK9oLcm9RMIzwvM91oHxewE1lVpH4GNHzWkE2J7YeXrkhVVawDywTWhWtsedtQA56TImHDCR/R92vqCitRw/qLcHRRIiMD/S79OEv7u8ozWfQ5C00UWf78hn5mpYAAG4LOQoTqPxplfZDU/b1sJ6moZD+rd5sVzkcqa+58MJl8vkz20bfij15cng0BX1/e4aubBBA0wcAQNgVWtrYJG2bYHdt0oJYfdRHnQ99f3VadieCBRTepLj3NRACkOETYMqvXp0KF1MwPScOiVrb8VAUmD3RW+Pg83aB869DOh6Xw97VQHT5MPEPnWXBBECwfs0ySHJWtEWo8O6ElkryExid1QsK5dcvyGYqpqp6bMZx/1/zSDE1ApCRLjEXFf0RrKwmbRtNDvmKlrOAcV0i5Z+QZfTC3Hx+xItl7nYsXjGdMXEu2B1T+Ki+OyxhSJGxExm/tfOrI2ZByt2tQFhpuLBMXsx5gceR9w3J3Uz+sankMGmHDdN92mqgT2rREyY9JFAtK/MW0F/3G+tKWDeS73T3G7egaqLpj6v7/7Z0H+CNF3cdHfRUroiBIEQ4UkQNEUKQIr0jvvdejw1EO6dJ7E5AOUqRLO5CjCwJH7yCChyDIASJNFBURC6/v73M7e+xNZpNNssmmfD/PM0+S2dmZyf+fbL478yuh2zWwrD1ZsNnfY3aX/KAh5FoR/hizTnK7tr/rAy2c3w0IG9GOYMPm6QyX3BX2jbex/W9xoWebkZuvbqRpS+27Wr1G8iORZ9OSDaHxgL03tjT5wdy4QL9pjLWsc8KR/vybZZcmmoWtRPtMcZ3l88cCB4sRfH7r5hD2qaL4zc6L75cH36lT/Y1LujJ1kSv2+W8EkSbILpMVephCxaJQ8D08N6jj7/FnlwSx5oaK7Vd+VxCE3Cw/H3z3ukqvCba7GzdpCn6cyk7qjgvwgiX32SrHcXdd5Qeo04xMkuxyB7hZ5PC8RLl2SRwevuxFY05l4QLFF5oLxo3dvmNqAQRbs8atOBOQs/eqTHDUfoP/Lamz+By0ZdzLTVcBsZp6kLV0jURU2jgPuXgidfKD7p2KK29XtolPCYWn6NR1uuYHhJWEWzNj3dPKHIXIQCR+PkeXe8FSBOy9YmKNLUlWeolDydbiYVZm88fedcmK3kXBOUSJ4PNfxq7RKlmP6owj0DZBuyUaOZPZsT/Ywx9KmFMp9JRgsz/OK/YHJNZK0e2BenDB3arMeEI2N7xBNymrvxKYx8pWLhGRgww2FjHBBq14MnFXh7s3F41mLlC9ACt/eWEjgAsiAo28lrzHO/hedWlunYStSexkEDYHtJLxw87jx4MfGXJ5kkO4XhiWdKWqWQPkLHy+YoINexyCaE6xOm7zudjmxf/3kpzz0m36CW3MSYga/I7C5F0F+xxyE8xv3Tx2bJ2wvR1n0WKtoJrtQnLkXhG05VpEDl3sLaOOL96MgEDlhE8iSHSjG2+u2dxcs9MV2pFzLp6hV2Xq+A0JBVtfOJNl6SnB5kHllyHYjrUPweMl9DOJCUm+xW57hBbhEJvbpQPu3YcoQ3TM3KhhA7gZ4It7cV68nF5nZJLYmIsfthVctFimf8kXbO1ebEXM9AHYenGnO6tLYiE1LdTt7/KG/e2468Z+5RIch6zu2Zzm7W6JAtvrbM/EUlWxHVNjzoDtjU8XhucetmoYQbNagfPAQ23MRYi6TEhyeBKjcQovequfOxJeIxaG46hQrMHIJCdnQxs37wCwNqteLvFwJ/QSduIIQb776XXuJWv7rp8bsUm5MQ1/G0KTpdARiF0pbOZ/5fqIXhRs/PHzVlOKgsHhYSXMZRJ+r5472yI5ArsNd+tc2Ac2jRBbvohSlwR9p4yIywAAIABJREFUbRZEDcvhrHbc2y1vnk5i72Fg/9d5+M8A30FS0HB9qBFsPj0cd/6IWVbWn4gIc+KgYd/IVvo4nFNGxtOOtS3YRiapqhBlq0YOr5EX/NnvCvzAjrPa8ILs0kSXQCCdEalnpS00QygUhgP87yfCChGF1z6f+ef9dmMNfovy4tixSFuiSyAIQ8H2etDuvz7dIVlI+C24JAhC3Rf0omCLxWhpll0bBOlrFtx8v1Rif2Wzm30YzxyQra88+JIVFWz84N3kz7mu5M+CqA62RRFs3IXvmMaIsufcSPHZwGRhimjldoycmzukjgp+hZKMFiSHxhuMbcjVI6uSbdmwZeAzGBNsDYM/9+sqsOhP7PP2mH0X2G4fGRzC0WX/4GY3tqNzgN+JYssT71HCcCDsYrmK+W6ysEJcttCeLduG78nIPK9nO47pQBjPkK3SOyPND7Z+Oh7ctpP0omDD/oZ/eD3D23pcX2aAXO+dtmZZ/XUIPtSsKG5Z9UQ6BbF17H/xhD2dv04ztoxYhWGL+M3uzEx0Cx/ZH0Pm1H7mIn9BxxaNizY3LHh9sY04r0vCwbCS9pC1Wz71/PXhURBRrOZzx8324/7BcGXYsAEed3l5kpsO/ixEh2Fl68igDocBhNhdmbpHI+eiJ5ZpYixWwi8kJZZ9J89JK+01tmVLuuT7wU3Nh63uO9bmiUwbguYS6HZ/V6tjziZ7QThYmfbsVdFzgs1vfaCml2rhdOJJ7VrWXGweGPWfUFZ/HWZzm+9J2Q/1AMLFJBRsBAVFpF0csbMQgwerbAg2tkW5M8cLHHsX7px/mL0o2/eBLA+kYhph5RofRmBSSjc+K/Yaex0E1b72/JdWNzYzThk2bHkeapPjpbXTtxCN8KnpuDkhFBBbk2wVYg96XU50Aa6lhLQIDfnZFs0KNm6SCIPUSozLkONtnjgjvG2PhOPARnfWoM39E5J849yM4RBBnM0wewGw4PODEubUk/ScYPOwUtKKYDve/unPlzEBv83CBfUTZfTXBfiCEZNskIPpYoNwtEuMUPlx5f9z5yDYpYnC8Bkg4O9S9h3lR4i7bL734apAuipLRgFuAImQzvdj88zxm+w49p+kezqfTCuZKOllbYkCn1N+8NL4VoqXJjqKfZZZ0eVzzSpVaHtNUNgnSK1on8PfZQ9gP2b1CLMlg3PWJUpCGmTbh1tidStm89Ys7KaRR5xoBzgBzRhpw+9wGPw2hNX3VQbZAa9XBdvDLZzDXWs06n2LcMdeNKlyr0Aw3WXtA3tr46b9B0aq9v6Ws6f391PQV1EegSH/mS65UcmNtcgPkrX/vku2Hje158dY3YTM8ROsDpsdwuP8DJsYtkxdSStsHjzfZ8xxbhCiVOwzTJDx8a6++QjHyAqw6Mja9H7sZCwZ1CEAMR+YvApt5505IclfTHq1Rll/8OrE1ImtzFh6QDyjz8Kj1N9E/ahBf1mwUT7JJTZqA/270KuCrRX39cPLUtZsnbgkj2A/cozN/7YBDe3ARaKVuGtisLjAJYKNQLrPFbBXZFULZwVMHHayMjo4zmtyh/KjcZl9fwhZUJYNm/MrwBJrYhJ4M3c42PnBrr5YS8EpAJvPMPUfooxAuqGzwCYuI9hgZJIXl1U2bEixG0XYsTrNdzIbhoOtTN47Yo3v47pB31/I9HmitcPuE3Okz9WZPzariMvT6wW/HSR6UrCh+O0fhstvzHU4Bsu6Py5jbB8agOCavRjCowisCpI/89KqJyJEh7jeCkbF2OTUBOEM4ebFvtekbiKLAFs7O2d/MMluwfaQS24UMZpmy/V8f7gnr5Giv/ArUWz7sUU50WW25lvoC1FEkFnMhka4xC4NIYW5APlAwxuSeiznDfrTJOuT4qFZHdv3oaha0eqn9SvQLtOehZLrfakLHvvWx92Rvt8I2mGiQOBbHP6wUZ3FH0KkYbbAqvXjg7owkUcvX4zYFm20Z51C5POyUgqNceUk166SQ70RZ997xQgR4i/6BKUl73BRo2cu/hgzE26A7/eDQZ9veoNnfrhwXEpDwfTyNVL0OH63htXdNdwH24YLWv3oNCxNE30RyJbQNXg1h1EU2K5kKxHRlLW7xpvzav8ce8/ZXC1EF7g3qGPlKhRVGPkjOnPt1vwcyTLwQGwVkdiD9rBd5NRbwgovBC/0Rbjevhhxt1tEsKV5y9rGPkwE3zu4jL4qBnfpLdzgp6wSwwsXcQTbrKw44GFWr7Edf90H2MReDe/RByNtnrQ2bPuQd3UvX932lqgYavDS3Ciow8aMlaNCwWEznOgSwZbHSDdlDDW8JY9JnbLss83vAb+rswfnEddwp8D+iziWbGNOF7Tl+1Ej2DKprChkKiIu4vGZ42gNRCVOY3MFp7NDdmWd9yU8vSzYijoeHFHisiippz5TUl9VQ6iC80tceRSiZyCmmn2+CYbLxR8bnMsLnEYgWn7QwpAB2X6vtX6xXz3aV/XyNVL0PoTQYLtv+qAeYZMr2LzAwcGKzzYrvthV1hNrIQ/aZ/nobAV2ZNbvbi65IclCSipWly/PtP23X8XeMWi7qNV/OY3G4Bc5SEc1OZWV5zhvZkCoJUQf9qGx1XC8TjfV71QxevlixFIudwb1ksDyYRhb53hhfP6+9cvoqwfg73aVfxRiUMF4mZhRbOkUEWzv+ce6N3j243GMj8GIvVEvXyNFj0P4Fi98dg4OLWP1M4bpkawOG2TEHKtyadYO7JH3cs0RzQxgXOuS2JXh1ihjht8hBGUo2D7k2x7iXzP/T7v47/RivuSBI8669jcoI7vRUNCzFyMiFduHl2TW9RLBH1XG6pqPrIwbcT1x2C/wJdjK/i5XVT0RIToMPyjY8yzLDZd95u9p0D5NL/e7uq0S9nESbKIccAYIBRtb7TgOhOErcJ5bKKhj63/xzOtfusTmiz4IIB0mOoeod6V3wCE4bhgFgZBQXwg8rjEbIH3UV4K2pKoipdR/fX/MgdhtzWQnYv47hHHgRH16/WLEXUKeYGNJtixPSFbW+t3RALDRWSPNmyjEIGOf8xftx4KcgaSfOptAunmG3HYMux3yDmII/YsC3aeecLJhE+2C8EGYhL9lrFSFgo2bkFCw0Y5FBZzINrPP+GSbbftcE36D7DahWPouDgA5QcVjgo2oCPwOnppW+ITpzOfgoC32agtbSVO9EYQXT07C7dQLJ0IsNrxPT7Nz7q7TTuTQ64KNbdH1co4dV0a0cJ/R4NB2++kByJ+6sYJziiED5wMEG4ncx9n3mRuWd7INfEgFfni43p1nx19p1Kn3RJVJgWgbL3xYZQvz1eItOo8d/3WmDjGGsX72tzlNE/WTrFjzfU/0IWv2CfrGtoxVuRphROBoO4ff1m8GhxCGpwZ1fG8IjBvuPtH2gUyfiDZSxvFdxN4O21JirhF+52nf9q5BD2zbaXpdsOXtw3P3W5arLxHOwyXffgNnib2HLSaNEC6x1eRHhvhTpKF63H44MLYe75JVA+Kq4bGGzQ7Xk0K5hq2PNGioboBEGcQEGyB8Jue+tGv4Gz5n5kqRtnmOeGyjYuMWy/+Zt5KFEAsF28I29ldtDs9m5vO81SG2Fg3ark8GkWzoKP/7c5svogP0umDjLoAPQfhBJIXFu+127i/KB7TbT4XwZcEO4NyqJyJEFRCryb7HxJnC3owYVCOsnBM0S1PX7NdE7CuitrOq8JuSpiqGBPs8srq0hEucBlhcuNfntX3c1aY73Mjq9wtuthFTMcEWs1VLV9kQZt8NDqX5P/8ZOY2VOgJEhxoAkXdgUMd8QsGG5yd5q6+LzUl0hp4WbD7iMmr/a5lqRMppJQ2xtSueTaHX4M5/LaVqEmLSajuCjSClrJYv65IfGOzP2I65IU2NUwS75uCccIp/eU25UxWDin1u2A48yiX2XeExAtOSwzYUbISYwf5rfKZunBWCxoYhplgtPtrFQVSFgg3HA2Kf1Tig2ffhNZsTOadXDA7hUHBQYPuG9yi2dh/zr9nWRKi96kRX6WnB5sFgMyvYrihig9IIn9Ns73b7qQiS9a5EoM+qJyJED3CHS74TpLObzr4XhdLkhHh7Vlb1CenBqj7BQ39a4jzFgGKfHcJcsFuTF2ngO77EYFVrfPqC3SOflmlU0G7JWCgQD+GtuMmI5f/MixiAyAsFG44RhOLIpqp6y8a90SWp4Ailc6VspauhHwQbkZmzedfOLKlfMgHM0rBV74GB6grkW616IkL0AqTAsR+Ur9vjn9vsh2ChBNdlVZ9t1is6nKRbDAA+GG24jdgM6/hMA+9l6hBTo4J2rBhv6JKk6FNApg/rg5uUdYJDK1n95wmTFRmX1ePYSh6r1WGqqvWU6rB6+kGwZVPIvOxqP0hN4xO8795uPxWA0emKYfJdIYaddsVapp+1y+hHDAf2W8KK1JE5h7Ed+7lLVm3JI0rk/zkj7dJMA1dk6lg1Zidp5qAtK2Y1gs2DyAsFW5r/s2ahw6/kkfVgs+AQtm9jsrZvEmu9QT8INnKFpncBl+TElWkWEvH2m2coX+DVfUJcIYQQ1cPq2lSRepwACLP0clphIogtU0JwbB1pjxCbLNh8QFq24/cM2i0QCQWSwhY+N/NhCij6ztuZYoszK9ge8XWho5/oAXpesPltCgzruQO5oKRu9yipn26Bged6wZK5EEKIEvF2jHh5zuCShYInG8QOWz1Sh43ZqqGdl/8t284lGTeWD85ZwY5NFzjHsGIWCjaYIhRIpv9/+TRYo4NDi7ESmJNVgIUAzI74jb3Q2jwdaSN6hJ4XbB7uHP5tH6a2Xeztg7uIPSzS/pS6BlGpt9CStBBClI/9JuBNSZootixxDPhE5vB7dpyVr73sGvx6cB5G+DE76MvyjPL9yhn5OfEY/VjmUJpp4LRMW0KBsMP09aCbjSOhQFIQeaFgS/N/1gSI9zaaNV6tojfpF8F2vkuESxmEH+ZehmXsHTsZENe++CTu/aKN8VynxhBCiF6DFS2XeHZu46YUaVnwumTL8NvW/tuBSUo0LpprkKvWB6NlJWzT4BCiKgxZhQA7NqhjhY4QHndEuifILWkbvxzUb+wGI6PPUNMXgs0bP8aC/zUFyW1dfqqrXuMMl4i1jqXHsb9Hmnz4ZXu+cCfHEkKIXoEUZvZwtksCwBaB0FLEWNspU5d3I10k/yxjh4KNTANz2nX4t5m6n/pxwz4RdzWCLZP/86BM9VNWLmK7Vzs1/U1fCLYSIQ1VzEC018AwdadOCSj74uKVxOrdBr6KiNzruim9lIQQYuCw6x9G/2e5/JhpeWxt5x6csTN7I6ddEYc2oh28bWWaTF26dTlZbBFz1MZEmC0TnL+2DwUSs69DsO3gkmwGF1mbvBSPos8YGsFmH26+DFtVPY8CkBdxlw6KNVLuEEjxq8GhI+zYNRiudmJcIYQI8ekBl3RJovKRLvFwZOXqNZeEMbqizJiTNh4rZVxjY2KN1FEEiCVEDOExQltnbvbZoeGGOs3EQ7DmMFtOmHGgBm/L9oyrtR/b2IvC7PUfARYKNm66V3WRm2zMW6yPmRRDcPAYGsHmkvQfvR7Kg0jVYzoo1tZ0icv2pyKH+dtg33diJ8YWQogUuxaRoontRYTR1DnN2AE42tpyXdyvJC/5WBgOxOHm1v8tmfkx5mMuyXqRhRWw0zOv73O1sc/ms/NHWn8TGszlP5E6bM8W9f2mXO3H/GRkLtFdEYm1wWSYBNsWVU+gAdz1dVKsEcrkGFc/vs4B1u7CnKjYQgjRFnZ9mc0ejneJR2aRLUm8JxFZi9i5BA3/a5tTWDZSt5n1e2u2wofIIOhtKNiYx1cyTlqx7AKwl6vNVDAZH7x9rpzDCLHJgg1HB2tPftENM22ec1OKOjEEDIVg856QsS9Vr/AT16FtUL8VTGTsXQs0x039wIJthRCiMHYtwk6Wa92nWzid/JZXWB8rt7l6FG5fwuNhhTcd2TDSluspHpeH+NeYl5zkki3KLJtaHxfYXGOenM73nefwsJ6du2tgnpLm/WRFjV2Se+UkNnwMhWBzSXDD2DZgL3CllW07JNb4/57ralOP1GO0nXdmGTHvhBAC7JqypT2c45o39M9CsNnvWzmujT7YVs3GP8Pwn9+GSY4EPtTHfi4x2s9zUNvE2h3KNdvKO/aca+xuQRt2MhCYS1mbJ7MHfCzQU+rMETs+xNm4TB2rfTMqePpwMyyCLXan1AsQEHiTTtgb2EWBuEJ4Ca3W5KlsQRDqY8Wy5ySEGD7sWvRNl3ilx8Qadly/cImx/1P+9fwuEUCzR9rvZv2daNfMmP1XEYiRxjYn115ie16LCLI+sQ9jZ4GtzOxq2X8j88beF2eBB/zro13i0BausiH+7rW+2QK+xyW2emwFY5vHby/X/YP8ueF7XcllBJv/jZBd2pAz8ILNvizcrSxX9Twi3GVlnU54ZfqwHXzZG3or5bCC33q4ocRpCSGGkx+65EYwBPuvne06MzGov9uuP2z73ekS8YZoIgwGdVe2IdZgjJWnrY830woba0M/xzDROgJpe5cErv1ccIwYapMEG31ZH6SQOisyHjmwD86Zy9F2Lt75rOQRwBf7vLEueZ93NvGexJAw8ILNJduhsYtFlTzqklxz75bdsU+zwvL5Qm12dYL1davCfAghWsWuIbPaw/cih+oGBvchMza3p3i2X5iTB7NprJ+7MnNja5Rt2jCALWDUv421H2/tuJZuGxxP7cz+7fs9217j3VnUuY33c4R/fp4VTFCu6cRvghgchkGwrVH1BAK4EKxUgrdTDV6s4Zr+rRK6I07bLq49exEhxHCzaKTuRVfAI96OP2EPT3RkVgmEygjFGgIMb/ojM0FpL3W1go3tTsxGrs3Ukdj9fyJ9xhiT9m+PL9jDC81NXQwjAy3YTMBgTBoGHKwSluFxTc+LkN0yPhExrukLltgtYT4utvm+VmKfQog+xa4H07vE3orfjpft2vBSg1NmjNQ9XnWKJHsfmMmEgdQRUKvY3G4P6mu8SD2E35gs2HhPflWQVbzDXJJBJoQdiwOt7fUtTVwMNQMt2FziVZSX1LfbsNS9WieSrHdIrAFGskda2bLkfoUQfQJBYF0iTjCYnys4xvWMsBZn5DhPxUwqFiAOWcXBXXeO1J0QEWswQ04fq9v7mMHOeT2t8KuG5/h8niu4ZIURkfuOS1YLb7A2r7Y3dTGsDLpgW6nqCXi4MG1oX9QHGrZsEu9UgZfVN8ru27O5jcHF+OEO9S+E6DH8ShrejGzv1TOxwGOSEBUr2jlr2XXin8HxZyLnEDz3cGtP9oLJCdR9zEjGZVVuJv/4JZcIJmK3IYbYpXjQyvVt2nvNH6l7OqftDjn12MARj2378IAPv3GNL0KUwqALtuWrnoAHT6hrGzdrDu8NerPrnFgD4gmdbGMtpkCNQgwu3luR/JSINOyzmnHW4uYYm7BwmxHvzr+5xFsyyz5WNrQxn/LHZnGJl2Ze7LOQN3zy8yubmGOWUFgC8dEuyVbYGOQO3aVOP9tZmzldsnvy9xbnIkQhBlaw2ZeIWDuzVD0P4xj7Ip9RdqfePg87iDIcDBrBhWwjF1zMhBD9jV/VYtsOkba+qw1f0QxbWn/n2fXunrTCxzi7wCV5Q0Nm86UVWIm7jPnbGNF8mg1g5S/MLb219TfeJddVvFuJy8bqWhqH7SBf0vR+7Jzc5pIwHO2EGhGiEAMr2FxvxF5jVW3fsju1i8rHXbLUvnjZfdfhKBv3Z3I7F6L/se/yHC6xS6PM2cSpfP9xGAiDxKZs45IgsVkIX7FpnXNaBeF0pr2X2+y69FaT5xKod+Wgjuvq2Jz2pJjCkQC7XnZuEGmX2LivNDmuEC0zyIJtyYrHJx3JJlkbjTKwixPbFNxRdtv7FVsSEsgf2uVxhRAl4tMvscJU9PqPKGF1ne1HPDzftz7YOr3c1Tp1LRWejJe5tUewIYY+Fh5vE1YEsSE7olHDAN4P17JpC7T9g5XNMQmx97GXPe7R5FhClMJACjb7UnHn1c3VpxDCdmDT8LcyO8WzyiVJgFcts98m2NPmcLa8nIToX+z7+0f7HhNJf+k6zfBqvNolwua20KPTXl9nfRCv7ODgvFlIi5eJYZZtj5g728rcBaeKhyk5PnE0YPWL2JCx9FYkY29KsPnAvAg9ROeH6zSd6JJQTC/780q9AReiGQZSsBnzWvl8RWNzkVk7km6lDDDqXa8D/RYFTy3uSrepcA5CiPbhxi8m2AjTwdbf1SQ2b9AHtl4HFx3Q+iOvJtfm7/kywiUrdFwz2dIkptvzLgmsO5G6rKOTnTu3H3OOoOu57dhM1vYPRefi5zPWziPXMnlOQ3tn5vNjl6SPKvXGW4hWGVTBtkSFY4/OGt2WhV1YEEphtO0q2MInX/511RMRQiT4NEusQLFFiMB4toG96VVWTrPyyaCe1aaLCnqEx2zSnglX17L4FarbfGkKO/dptiRd3M6M+HBNCTbf5w3W55ddIl4RgoTjmGDlkaqD+woRMqiC7dsVjct24blld2oXlNEuSQ7cC7Aty/ZDr6X8EmKosOsCK95ru2TVne3Gj2cOv4uTkD3uH1vtZ9XIjo+zpxsGhxAti7kkHEe9sbGljTlUnVz4DbTG+Jz6j+fUN8TnS76p1fOF6BaDKtjaTXzeCo+5+vF6WsLHATql7H7bZHUfl+2+qicixDDh7XMRZxjxk3ng0zlNWTnDtmsVO2eVnFV/tkVDwQZ4juYKNr779nCsle8Eh0jhdCdz7KCt18w59fLWFAPPwAk2u1gQhHGuhg3L5W0r6/ro1qXhjXRxH69nFFsVGBxXufUsxNDg00Nt6kueaInBtiUG/wtEVtpucYmD1PRB/XrWfoxfeUrHx8ZrEz/+yJyxFrBCINxXrf1R9nhqo61Va8dv0Des3SON3ohf1Ts2cohcxzLREAPPwAk2l1w0uilwuCBtZhec35XZqQ/8i51J2W7wZbG4zRHniquqnogQg0gT6aEaMY2V46ysk6207+5/bIzLXO3OAA5bK9kxUt6t5cfn5rHodZWUUmyNLkI4j9hqm9V/w/dLQO7pvKB8Kq9DLxjPc/FwRmdVnJdUiK4wiIJtvi6PRyaD68rs0C5OXPBucMmFtpc52uZ6XfZOXAjROm2kh+LGkRAYiK2PRI6vgQC07+obQT3bojFTjpN8X3lbrkVAjJGf8/C0wuZA1hQyv4Tp9K63YxuE+Zat7msuyTaAZ3oY8w0It3FcG3MUom8YRME2TxfHesiV7AzgDYlxXW81ZUs3IbULDhEnVj0RIQYEQkyMKtgWL0aM5S+1crOJnbf9qtxPXW3IDkTcd10S/HYyds7Ddg5BdEMzklkLjM/KGbZjrLyRrD0WI20/6//izHYsAisWh43r3X3W9n57/I1L8oty8/21OuMTdmRthd0Qw4IEW+uQ6Jfl/tJyyPnAuGxRLFhWn13gAJv3hfZ3+FPVExGiX/A3ZmxRbmZle/v+POsPEbJiVIPTsffCtvWycMWM19Y3zgYTXa3nZJg7M4W+Ds85FuMBf87YdHwbE3F1dWQM5sAK3m5+fq9YW5yoYtkCEHyL+dII4qStjuBsYt5C9DWDKNjyDGLLZvfMRbYsMNQN89v1Omyb7O/8BVkIEcffkLHylXp4pjHQMOY/0D/PcwSAE6ycQzyyeuPY8ddtLFb//7fg1FiRI1hubIUs5QWXiDRWy34bGfNJGxOP04ci/ZBUPnt9IIE6f4cFCs4v5C4ro2zMF1o8X4i+ZKAEm10w8IiargtDsWV5Vpkd+rviPcvss4vsaPM/zS6gz1c9ESF6De9ANMolYTZmjDTZ2NochEclwVrtOemSdo60u7uRWMsQC2r7RKwhwsfGJOxHzOubFb9T/Nh1PT7x9PRCceHg0ExWPwNC0rcjRhwJ1K9xxVbTUsjPfKSVywsG9hVioBgowWbM3oUxyGu3VZkXDLt4fdMlOfb6FTxZCfOxTqOGQgwhR1tZpc7xMFgtjgAxwcZK3DWNBrPryZr2MH9QjV3YLXVOY8yYYHvCrnV3NRozwy9drWCDKbzdrc83bZ7Y1JG9hS3TWCgmrrF4jv7cJR7zD0qoiWFm0ARbmGOuE4yJeFq1jF20SCXDXWzMA6qfWNvey+KdSMslRJ/zYoE2k4PV2nfooRxHgJWtfhqcC2Id2LFpXSJ+9gkOYWdL/LJPWflLzvg4IxCKY6rIvJqxb4utIBJy4/Ww0tv/kh/5dJ8eCmcEPOP/6RJnhgl571WIYWTQBNuIDvd/vV1ALi2rM7tIYetBbKERZfVZMcfjtq+7YCGmoIhgC4PVsuJ1WNAGA/51XWY13geTJfwHdnGEAwkFF3Cd/wnn+XRVu9k4L2cb2Os/2zFCCa0VnDuX1S9UxLifWGp+LiG/bhT6x5tTyKRCiDoMmmD7Ygf75s50h5L73NXK6iX3WSXkcCXQZ2miVohexMQJidZZfTrTxEajpOOhYCPIdrgbMClYrftgy/MSK4e6WgN+xkR4EUgXkYah/xcKThunB8wWliSLCo4CwXGcCkLBlo5ZV7BZf4hFRGEsbpyuB0KUwKAJthk62PfedoH7fVmd+QCSx5TVXw9xJHfxZafpEqJq/JYjHo8IpUV8NQ4Fazc4NRRsD1ohcn+YxYR+Jwk27wjAFuniQZslrH6Ci8cyKwqOWeN8doHsFumNVgjP8/mg/QbWdvcwhJHVcYNMcFxCk4Q2cyl4cvZaLmQh+pJBE2ydWmEb70r0CvXerNx1Fo1i3k+MsDLGDaYYFUOG33Ik1M6m/jHcclzL2qxlYubqOt2Egg07LbYf1wzqsVH7HNuT/jXboqFgY8WtiFj7q0scpAhoG7OPxUFrXyt7pxVsW9r4V9jT7YO2hBhZzsqNdpy+2BXY1NfV+w1B/K1p/f69wHyFEA0YNMFWdGugGbC92KFku6zT3ODYrcX4gV3Yf4InWNUTEaJNiLzjr9cCAAAgAElEQVT/zQZtTrHP++11DOQxuGfFOQ1ki1jaz9UKNsQgNmrpzSHi6SQXt0uLwfeNG0Hiqj1MDk+bF7He2FrdPdJ+Bzt+eJApAJEYCjbYndzBLtlSnbrAXAg/so71PaHg3IUQDRg0wVbkQtIsJ9hF5zdldWYXPbYQNi6rvx6FFUSCY+5U9USEaBNCSjQSbKxisaK8XewgN3v2vX/Jnn7VV41wSUopVtI+FzTHXuwsf16eI0AWPCrJZYz92U3EcQvGJuYZ8R0XcrWBdEn/hN3c5Zm6+1zcxm6pOnPIwsre8VaOlVmEEOUyaILtMyX3hydVMy7tdbELJ/n5Tiurvx5nO3u/p5YpdoWoAIz/943UY/uVDU67jX3eL6kTs4xt0VSwsdKGnRihNLYN2i1u/cyeieLPildMsBH2gmvT5Zkt1CheMJJwPZb5AM/Oy4O2vOdmcyTzPT+X0mg+QojWkGCrz25l2V/YRZAEyRe6xH5lGOCzReyn1aqeiBCtwpaefXcfdbWrbKwekTkgFUHYlp1lbb+Rs7IU2rGxLYoYCwUb/bAKf4R/necIwPfrnCZyGT+eUx86Pjg/ryKC7Y8uyX18EbHjCs5DCNEiAyPYfEyzMoPP3mIXobEl9rejle+W2F8/sKr9X75nf8c7qp6IEG2AgAkFGx7ppEkilE1qm0agW4TOfpE+8gTbC642QwsG/ZMEm313/mnfIVbiwu1Wxp/kCFDwPcQC2kJNSBJyJNuYeLLGMhawBcs2LVuwNzaKryaEKI+BEWzGh0vsi4tQLDVMS7DF4ZKL+zAy2ooEm+hnWEX6oau9XiLWjrJySKZuT3KBmpD5VdB2YvB6jsz24/7BsTBYLcIuZh+HvVtDweZX98PsBymP5dQzZirYcLjC+YK58t7eajSmEKJ8BkmwfaTEvk7hLrOMjvzKH5HJP11Gf31I+MMlRF9h14LX7Ht8q6uN4r+GldlcEiw6DbVBGBAC2y5m572faRtbYQOEUSjYIBuslnhssZW41W2czwRenlNA0nV7ONPK8pHD2MHdnXNqmoAesXqxjfHbvDGEEN1hkARbWSts3D0e0bBVcbaxsnSJ/fUT45zisYnBAGEVCjZyc+JlSRiM8e6DrASsvCF2Tsy0DQXbJC9ME0LPmKhCmC0UHJ8crNavxMXsygjZgUPCBdlKa8vN67IuCWhL6JCPuzj7hF6lKT4kTywhuxCiIgZJsL3fuEkhDi3Ly8nf3Q6jYOF/caCVo4kFVfVkhCgBbj7ecbUr5ZvYZ3x54g7a860y9Ydb3TV2bKJ/ja0YDgLpNTe7WoYYCwXb5GC1/nWe5yYrcZMEGw4P7oN0VXk2ayk/srld3KCNEKKHGBjBxp2iXbCyF8RWYNn/jJKmBMe54fEKTeHOfJ064Q2E6DvwFrfrC9kMNgsOLW31xGHbyyXJ16f39ay+cS1Z0Z//H2tHarsR/vhM9noqnApcsu1I7LLw2jXZRs2vxOGJ+e2gzfesnpsjgtp+vcBbYUVtf+vv2AJthRA9xMAINs8/XHuhPfbK2yJoFruILukGP0BuCLGYVrG/4fNVT0SIDsCKVCjY2H7c0D7zx9t3fjffJmUFq9sks5LFtugI//zD/vkzdvwNa3eLS7ZXs4Q2avQTCjbGP8QV4xdWdo84RAgh+gAJtg+40y5k15QxCZ9/kAC5H2rUdoDAE3RtBc0UA8ztLtnanCmoZyXsePvsX2Lf/VH2fJnMsR9Z3c12jJhlMceDZ/xzxFgo2LBRY+XsfP8aRwBW4prJQUwcyausnG5zeLCJ84QQPcagCTZy+U3fsFUtuK3v3bBVcUjJNLLE/nodbGi2VUwmMcjg9WniizydewSHvmH189rxp+z5Di7xjE5jQk7nEucDRF3U8cCDjRwraeENJ+ed78dPV+JWbjBV7EbHuyRW2lg7750G7YUQfcCgCbZW4wONK+vu0y6o07rm07r0Kwjdg+1vd2jVExGiS7ASFgo2QFjhdfkcCdXdlJ7mG3svz7zQHmnOT1bCRgVtsFGb2Y6/4l8jwvIE29N+foTheKnQuxFC9A2DJtjeaOEcPBpjcZBaBbEWJnQeRLD1Y1Xt/KonIkSKiRucfBZ1SVw0PDpJRo6QuRtR1G7/1scTNsaT9nS+4NBGVr+v94rG2Yj0UvNkjuOA8P3gnDCuGmJrVFD3Yd/XD/3ra13ynqb2r3HyudQl6aEeae7dCCH6iUETbK80blLDZXah+3UZg9sFe06XbIkMOmzdrGt/t59XPRExGNh3B1OGt4Jgs0XPxfAeWy/ycpL+LXZde8faEcD6sBLsLBFWYbieL/mx78A0wMYiMwGe0ml8yBEuicmYZY7gNXagXMNmDupZvZsk2Kzvf/htWbZaWW27qSxHKSFEbzNogq0mL14D+HE4vMTxSVMTS6Y8SPA3Xtl+JH5Z9UREf2PCg4Cuq7kkdtgKLgmB8Ysm+/iOPfzYTbmaFYPVNla41rNzCDvzQPMzngyCie96GKwbYTUpDZv1f68XiNmUUqFTwRQrbKzOeTG2Z9Du61b/9dS70x6H4aZQCBEwaILt5SbbkxfvN2UMbBfUBV0SdXyQwaNtefubhbY4QhTGp2tji5CUTp/NHELwFBZs1s+O9nCSay4tHatXt9m5K7YaK9DO+72dP96eLhUcWsfqd2IVzL8mf+fqVr6Y09U01v7z1v5PmTpW71LBhrMAsd9YSXuqlbkKIQaHQRNsLzTRFluTMlfXMLwf5DAeBO1c2YcnEKJlfKqlEW5KsQZrWf3oIrZm1m5LezjFtfadI1zGVdbHAoivFs4HRFQo2LArY8WQ8Bu8z7dtjF1dEhg3D1bZJgs2VtHsnLNckj/0anl4CiFShlmwkTbm6TIGtQvsIq6xq30/c7NLshf8veqJiIGBlaQwITkhLUiozrbgJLs2QlmEJ3pb0VNdXKzd7xIx9bhLzBPIpUmYnfBahw3YKf54K7Dydbr7IHxHCquEl6cvbP6X23w3d7V5SFMQbI9mK+yc7XLaCiGGmEETbNhXvefykx1nObrEcQc5rAU/rFvKsFmUDEGquQH4VFA/ygQOq9/YtS1nzxe2z95jQRu+b6FQYlVuC2t7RVB/l/Vxtz1SH26druH7bzqkj53zVzuX2GkbBIfIK/oFnzw9ha1btjQ/GbR9w89bCCEaMlCCzRvtPmdP523Q9DZr+3AZY9p4hBBYtoy+ehBWIHZVAndRNmz12XfnZy5ZkcqyrJvy+8TxyYINmy8XtxUdExFr6VhX23ncoO0XOczqW6sxGLmZCQUbWQjWd8kKYDr+CzY+6aPwLOWGktAcrAKSAeE/LY4thBgyBkqweSa4xoLthBLH26fEvnqJw+3HZFgCAItquM3VCraQDUzs7JkJ90HojNATm9Xfi119CGQ7ytWGzFgjk4S9Wcg6wCpZmF2F93RqUMc15zUr12Lb1sJYQoghZxAFWyO7NDwdby5jILvQE0pg1TL66iHIXrCX/agcV/VERDXY55q0auTDXMDKrFamsvIXK3hU32jldhwH2uh/XXvAGH/RBk1ZjWI7k0DUqbPLVyPtXrP5vFevIx+/jPAfofkC4T4IDXJ7o3lH+vy39Ym92s7BoYWt/qt2/NlMW1bSLmx2DCGESBlEwdYoCO7JJW7xkX90kDxDWcXYwf4+Z1c9EdFdTGDg4Yjn5dYuP6YZccR2s/Kotd+6jVh8OA0s1qANwuoEG+MvQX1o8wZFr2NXuri9KSF5mhZsHrY2s4KN1TO2ZrXVKYQolUEUbKGBchYi9F9UxiD2gzWbq7Vf6Wf4gdncfiB/WvVERPfwWQLGuMS+6/MFT/umlft8ANobWxiWzxghderd7PxPRKxBzFN5BpvLpxuFwCDmorUjhEb4PsNt0sJgC2t94lDwOyuXuGTLs+5qnxBCtMIgCjYunLGLMvzULqZ/K2kc7qo/WlJfVYMN0Mb2t7my6omI7mFCYwZ7IOH4d1o4HS/NsdbH4hEvzrpY+4nec3N+l6x6YZc2Z9CM3Jz7R7ZeY0nNyTjwvy7Zrm0E54fXhqkKnFePBeVFLYToNAMn2HxQTpIgLxc5/OMyxuBu3h62KqOvHoAfmg3wpKt6IqJ72GeY6PtE+g+FUjMg2i6zvuZrwWh/lEtsz7Atw3HnqOD4CCtL+DlmyduGJUF6EcEWy4rwp0hdYSTWhBDdYOAEm4fgmaFge8IurI+X1P8oK9OU1FeV/MvKevZ3GVf1RET38Kmh2JbME2vPu2Tlje8RXpCsxG1oZd1IW/og+Gy9aP41EOoi85KtRLw4Y7k5Q8GG4wMp6L4U1K9r7+tg6/e5vDHtON6ls0cOPVlo0kIIUSGDKtjIR3hQUFeW7Ro/KqFXWD/Cigg2SNdXPRHRdchv+b1IPcFeiUs2NuKY8zP77JM8PQ2JQ4gKRN8lzW6Jhtj5L1vfd0bmhAjbJWsT5lfQ+S7vG7RFjJ1px5bPhAAJGe0Sr9As3LTc0sb0hRCiKwyqYCMQJrZqn/GvuYCXZUxPiplYaIF+AgeDDSXWhpbNI3WvWFkiWPmaAjv2IxNEhNh4wMotJQd9JY5aKNhYxSbl21VB/WkucZQIPUaXtvIT78E6eZvSXmNrihA9NjIugvPP7UxcCCG6wUAKNh8fCTf91X3VfVb3akndjy6pn6pAvG5qf4+fVT0RURmx+Ge71hNrKdbmwA7MBxBlBJuN5eacQrDZHP5g329s3g6P9LOZlfntONuseJkSU25tK7NE2r5lRcGhhRB9wUAKNg/eZ6lgK0Wc+FAeK5TRV0XgcbeN/eA1ZW8kehP7PH7WHlZzycrSXC4RO9yY3GvlArYaI+dgdD9DpLuHOjjVhhDCw+Z2nT1dLzi0ktVPa8ffCupJ80QKq+9Gupvfl3qwFbqR9ftKSxMWQoguM8iCDZGWhve4tqQ+CSwaGkb3C4i1ne0H6ryqJyJax8QL31kcakiOzg1JuCKFUOGm4gBri6g5NNi65HPAdmEYkobYarGQGd2EbdFQsGGbhrPDmdlK3pO9P5wdSG+1QJPjcF1ArMl2TQjRNwysYLOL8bt2QWeLhe2/59vtz3vWNcp72MscYH+H06qehGgN+/wRjX9jl4Sv+GKBUxA6bPfNbedukBri40xgr3/rkq3CLMcQDidclbM67MTYTpzRjzuTf419GaLvXSukYCJg7G9bfX8eUsbh+PCFoB5xembYGNszmx92b+dYWadA/zhSkIWA3KS/b3OuQgjRVQZWsHnIhxmLjN4KBBedo6S+us1p9gN1RNWTEM1hYoQI/Ig0bhTma7EbhMwP3JT2XgijULARnuNZG5NQHngQp8KsaPaDY+1cHHtGtxqc2tueIqh2DA4tavULuSQGGwLtK9b2dH8Odmp4ky7lEkcEVh8/HpxPfmFC15xbL+yHEEL0MgMt2PwPR8wzrBXWL6mfbkNA3DFVT0IUw4THJ+1hLZesKmGbFgv02iz7EwrDvg8v+tdnuST5eri9j9CJhfsoAn0hLGexsZZtw4OUkB2hYGN1m8wIrBLy98He7TyC7qYN7DlORrdbPVvEiE9WABGev7VjbQXGFUKIXmCgBVtZ+Nhra1c9jxYg6OjGdeJSid7jJ674zQGG8wgVnAwIcMsqVMzOktRLCDTiqCFunrHPNONsXcaEA5Z0ieA6qZWTbW4P2tzYYg1D52TTR+FssapLtjfD8xFxv2plbCGE6GUk2IqxmEtsePoJtoFWVyLqvgMRUk+w4TTAtiVhKy4LVo/OMrHzhD2eEjmP3Jx7ZMQ74m1BX8pmLxvr9DZSNrECeFyDNqxA1gg2IYQYVCTYirFa1RNoEgKBItbernoiomlucMn/73ORY5OETAPjfhxLWGULPSend4kn6KTwHdbHOyaqCInxIytbuGJbr//1c/ujS2xDv+I+CE6dBfs3+v5FgT5jkPN3e99/CFutP3fJ30IIIYYGCbZirFr1BJqAH7T1S/DYE21gYgjRQpT+b1khfh/blHhAYvR+n5U77H/0r/A8kqjbucQQ3DbS7auN/q8+dRNekzGP4MmCzbd9xx62sfY4JHBTMq+VaV0izLD/fNXPl4C6hPz4fXbO3l6MALYxG8llXIuCzYtJvnOISf5+jMnK4U1WrrTjr7XSrxBC9DMSbA3wwXK/VvU8mmB3+0G7tepJDCP2WcHOiphh27lkG71ezL63rD1bl6yYhZ7MGN7HBNsmds4hiLIGU8kTSjPHKr0zQmwbtS7Yi9l8drena7hElGaZq9n+gr5J8r5iO30IIcQgIcHWmKWrnkATnGM/dCdXPYlhxIQL8dGOdLXCJQ9Wsg62soWdu57937KZBnAiYFVr9uCcL1tZxCU2bPUIswKklB70GZs4mz/zDd93GFpDCCFEG0iwNaZfBNsjLklwLbqIiZWp7eF8K2u22AVCZ7z1s4oPTZFua+JUsH+kPaEzGgm2DXLqO5WGaaZInQLTCiFEiUiw1cFnN+gHwYan4LrYP1U9kWHCPh/TuSSsRqtBbVOwBbvS+puPxOa+jjRNMcG2vrX7fsz+zX9eR7l8D8u7i0zG+sHY/y82xpsF2rIdGsvneVuRsYQQQhRDgq0+GGHHEmX3EqTb2cx+XCdWPZFhwoQKqZ+ud/lijW1JIv8TCw8jebw0ETaEo4h5gJJRYBcr+/DCx0p72CWx1bKwlYpt17jMXEgZRUaErazMnTOf+6zP3Phk1geBZtfz8yOrxxmuNoBttv2H/XHE4YeCw7zfa/LOFUII0TwSbPWJrRz0GkfZD/ENVU9iCDnEysKRerx0ETFHRlI0XW1C51B7vNTKsr6OXJyIGxwNQmcRVtlCwQY4H5C4nOTvCCzSMdX7LuPUsH3sgF+Vu8AlzhJZu7PRduxN/z6ynqFkGmDLdTcr8+SMt5fi/wkhRLlIsNUn9oPcS7DtdFDVkxg2TLSMcIlgCSEoLSFVrs4714695UNWEGuM1bexVvfXnOaXWTne1X5PCcFByI3PFpju61bWtjGezJkP9nLEYIs5CfDZ2taOj3dJaI1ZXeL08Ik6451hfV5UYF5CCCGaQIKtPotUPYE6YOuktFPVwFbgxyL1R9YTayne1nBUgXZvmFgiSOzKwaGP5YyfhSwD51vZr4AtGquF5C+NiTYyfGzYaK4eYr/tUrCtEEKIJpBgy8EblH+56nnkkAbHfb3qiQwbfgtxvcgh/hdHldA/W44ftf/tX3wV26KhYKsHKclY4Trf+ni1yAnW7lkfTy0WbLcIZNTYzfo5r8XzhRBCNECCLR+2Q0Nj6l7hUPtxvKfqSQwpxEabNVJ/pU883jTegH8pl9ijER4EG7hD/eFrrbBlOnWdLlhBwy7ukiCeW2HsvNN94N9jXfHrArZxZ7vEjvKNVsYVQghRDAm2fL5d9QRyGO+SAK2iGvK8Qh9ttiMTSF93iXcnQXdnyRzCqeAw7MusvGvP2WYdFekCuzRCf9zURqL1yVgfP7Kx7rCnB1pZxcpHI83wfqUNXqrX1rG/E0IIUSISbPm0G1urE5B0exPZrVXKF3PqC21PmyAiPdTGvnw9p9mcLlnhfcC/Zlt0VKTd/9hn4doi4xbF+vulPaxl8ySp+zdcIiRZAUSokVf0+QKpsYQQQpSMBFs+81Y9gQB+JLewH8tORasXxfhIk/WTMAFE4vWjXbL1WSRFFBkNUsHGihaZA2YJ2sxNv/aZaHp1rxE+JEmhQLtCCCE6jwRbBG/43WsOByfbj+j1VU9CuDBRe0osPVMWwmIs08Q4aUaDf1v5P3tOEN69Iu2weytdsAkhhOgtJNjijHQdSJTdBo9Z2bvqSYhJ5BnX521vToI4aCa6nrCn80cOE+aDMB1ZJxe8lFewcp1/zbZoTLBtYP3uYf3/p+6shRBC9DUSbHF6aTuUFZ2NlCe0Z/htTv2SBc5FdKWCjS1uthxJ8n6llV+7JOZZFlbPJgm2OoKP1GlkTbipwPhCCCH6FAm2OHNVPYEMrJ48U/UkBg0TP+TLnMr+trc3eerzLok7Nk1QP4/1+TXr7zd1zmVbczOXZDAgBMeLmfm8G2m/qtV/NojJFluhw95Ngk0IIQYYCbY4s1c9AQ82az+uehKDhAmgr7okA8CiVvCIXKCZ830qJ5wA1owc3tLFty3Tc8lOkbd1GgpAIPPAOlbO9a8RfDguhA4Oq9ucPm39v1Nv7kIIIfoXCbY4c1Q9AZcEQ91aIRTKw0TNF1zicZk6CHzD6ubLy7NZh7EuLti2sf5IT/V2k/MiEO+0OYdZPZsk2BB81pYVwWWDNp9ySWqpC5sZVwghRP8gwRanF1bYdlDqqfYwcUMYDATPc/a3RGQd7mq9OTnerEPHVVZOcoljQBZWyQ6wsnuT/W1e59j/Iuhs/i/512yLhoINeB8SbEIIMaBIsAXYjyMpgMIf4m5zqf1AX1XxHPoStgZdstqEwX4a8+w+q7/GxZOYb2THfkDojKJj4ABi55zoEgEYMsaO3VDUNs7aEj5mz0wVK6pZb1HmTyaEo/1rsh6c7pJVNSBfKGmpLio6fyGEEP2HBFsts1U8Pj/AO1c8h36GDAEXBHXYq61u5TOR9ggiRFOe92ceJ1vZwcrMQT32ZWNNiK1sou3+eh1YG5xbbgzmdZcVgtaukqlDfE4SbNip2XkINGIFItJuVeYLIYQYfCTYaslLPdQtRtsP8FsVz6EvMOHC/+ofGS9KiGUFYMXqiOB0xBQ5M29vZnUthUwANv5O9vRnkcOfYx52/BCXBDyeItiut6XbziVbsZ8Ozj3FJSE+lncf5PKczs6Z0fp51Y+9TbPzFUII0d9IsNUyQ4VjX24/xtdUOH7P47NQrOGSXJzLuWQ78cT0eJ2sANlQLXjejm5FqGXhf2VjYcs2JnJ4KitHWtnf2jxoj3iIEhz3Ky7xFI2lsiIV1dXeE5V+EZ2sot2iwLhCCDHcSLDVMn1F45LYfZeKxu4LTMRg0L+Hlakz1Rjbnxg0zcsKAC9Y2aVdsZYBB4MRLtlyjYHA/F6BftgGHZV6Bdvjng3aCyGEGCIk2GqpaoVtV/uRzkt7JBLIxzl1UPdNE3Ij7W83Ia1okAYKh4B/lTUh7MdsrPVcEtst5tRQBLZM11GAZCGEEHlIsNVSxQobhuOXVDBuv8FWJ9uMYZ5XVtn2DerysgLkJW9vGQSgiTa2aO9zia1cKCrrca+V7a2Pp8qelxBCiMFBgq2Wz3Z5vPesjO7ymD2FiR1su1ZyiTfkMSZeHoq1s/qXre2drnaLkdAc+wfbnHlZAb5W0rTDubGVearN4wqXbJNu5fKD4dIW54iT7LxrOzEfIYQQg4UEWy2fatykVIiM/1yXx+wJTNws4hKRtr77QNzgCRkVbB5WzkLBRiiWJazcmVb4rACIomWCtkvjuGDHY7k728Zva+9tY+CBSr7Sb1khkwFpprBTe9olTgQTOzG+EEKIwUSCrZZuCjZifx3bxfEK4wPQzmPC4sEODnO8lcWCuvVt7O/buP/OOYeAwqda+URQz7bonUEdHpahYON9reaSBOwdg+C69nC7L0IIIURbSLDV0k3BNsb/sPcEJpSwDSM7AKmSyJV5vpVOCjYEVSjYyDKxgpXrYicQc83mybH1gkPrWv3Odvy9TB0x0s5wiadmFsRdRwWbEEIIUSYSbLWEgUw7xXUmLm7q0lh18cnHidqPkMkGnO30Vi32XsQb+1hQzzyigs2D0AsFG7aHq1q5Mq3wwW2Ja7dR0HZ5q59eXrlCCCH6BQm2Wj7auEnbsKr2/S6MUxTsyPaJ1BcWbH51bj4rC7okXRPpksg48IAJo2jaJ6v/k51HaqY1gkOrWf1ngwwGWX5u5U0rXwjqEXpXBnXYvIWCjc/9Bi5JLyWEEEL0PBJstYQhIzoB3oHPd2Gconw+p75hfk2fvJzVOUTRjDltiOC/r73nOyKHEVShYMNAfx0r58b6w77N+rzcnu4UHFrR6qez43/M1N1q5XVXG18PcSfBJoQQoi+QYKvlQx3uHzFxZIfHaJaYYGOF7IW8E7xTwlEuyYnZaFUSb9Db7BwyEuwZJCu/3sqfXZJ/MwuCKirYPAi9ULAxD7ZKT08rSOlk42KvFqaPWojk6wpWK4QQoh+QYKulrJRFeRxcZ6uvNEyMzGEP/7WxckVXhphgeykvI4C3eWMrc54mpoQQZhv4i3b+JmnMNJwu7DXbmNsG7f+Xcez4S7HO8F6142zZfiU4xPbu6UEd4i6W7xNReEAT70EIIYSoBAm2WjqZZJvVnB93qnMTMKxSresS0UIMsNesbmkTN083ODUm2KL2a36MX1iZs8Vpkr6J+RyWqUNQhYKNrWm2WY+u09cNrlaILWxz/Eo2tp09f8TqGHPuoO3GxEtL83cKIYQQvYoEWy158b/K4AC26Mrs0AQHK1d4R27qH6fKHMam7A4v2n5dp5vCgs0lq1cxsfYnKxdaucUlDgGsvuHIEMsscIDN6apM/s97XLL9OnvQjhWweoLtd5G6D/nzDg7qEYVHBHWMt7iVu+uMIYQQQlSOBFst/+hQv49ZGVt2p6wOmfj5kkvipoVpmABje0TbMtb2VzndFBJs1sc3XeJdGTLOyhbW/58zdY/4kBqsxn0raI+t2SEuWQ1M3wOppPYL2s1j9QvY8cdz5j1TTv0mdt4hwcoZ/R/uPrBRRJgTVqVT/28hhBCiNCTYaunUD/i+ndp6s35PM4Hysj291NUGiQXCX2D0v1yO+IkJtpiH6NaROpKWrxezd/NBbte2p0+62oToa9ixWazN7/1rYquFgg1watg+rLRz8SRdP9Ie8FzF0eH+zFwm2jmspH3Sj3Wp1b2Zc74QQgjRU0iw1dKJHJP3mDj4eQf6nQxJxE2QkGOTgLPTR5qQQQDRtry1fTit9N6eYeBaiG2Jhmme4OI85wQ/r5dsDLY1Q89YPnuE7jjRt3vG2jGvhYJ2W1r9edkUWfYa8Yc4HZE3rku2iEuypncAAAbTSURBVO8P6la2ft6pc44QQgjRk0iw1fLXDvR5WOMm7WNi5CETM4u6xINzrkgTHAZusTYrZARQbHUND84p7MPsHLYx54i0fbHA1M50iTdmmP9zeecFm4eVr1CwMe6tNj4x01j1G2lllJtSlF7gknRaWdbyqaomhxCRWBNCCNGvSLDVUnbIjQdNKNxScp+52Fi/M6GChyj2Y4tHmkzjEtG2orW9z8UF28uRHKdsQcaCCsfs5sI5/dnGw5Zt1eDQAsFrHANYiQvTg33GxbdLgS3eva1s7JLP8y9dIuB+GsR7E0IIIfoWCbZayhZsh5fcX0NMqLxlAmlZl3htrhtpwpbizdZmZVd8OxTbPlbeQtEWxkHLA3EYCrbpWbkjc4GfN8LueHt6UME+mc8edt7rdh7ZFhDHTxY8VwghhOgbJNhq+WPjJoXBIP+GEvsrjAmX90zE4NHJluUekSasWuEleX7kWI1g8xkDXnVJntAsS7rE47MRL0fq8NhEMGZDqbDCxlbpIg36w4Fjd5vX7X5+5xSYgxBCCNGXSLDV8kaJfR1fZVBWn01gTxNaiDZsxcLty09Z2TFyal4OUbYbQ8G2eL2MBBli26nvucDJAwcG628ll4ThWCGnLwTlGGt7Y4MxhRBCiIFAgq2WsgTbH1wiOirHhM2pPuwH84mF/QjJC5qLLd7KQR2foT2t7Nygz1gA3adigtbHcyOR+9Iu8SQlUC/tfuMSh4pbZJ8mhBBimJBgq6UswXZKvXAX3cbmMs4LoGtdEpetHnmC7XIrP3S1dm/bW9+XeieGGuzYtPawZeRQ3e1i6+82e7itwVyFEEKIgUeCrZbXS+iDrb6zS+inVEwAPWDiaTGXrFLl5QJlJSuW8sl54348MLcJDvE5+pkPFzJFYF6rm88lzg9fDM7hbyS7MyGEEKIAEmy1lLHCdjmemiX0UzokRfeijZW2RSNNcASY18rDkWNwoBWyF4ThQIiLdi9Bbl0SaoNVNTxVCeYbs187MpPlQAghhBB1kGALMBHxNxMdBFgNY4E1wxllzacT2Hv8o98evczKapEmJE+PCjY79zU7dyt7epWrFWIExh1dYAqIxTDzgRBCCCFykGCLM9Elq0yt8Gg2jVKvYnP8hwmv77skNtqHgsMb2DFCZvwn59xr7PgYe3py5NxGEBx3GzkNCCGEEMWRYIsz0bUu2M4rcR4dxWdFwFHgO8EhtjeXc4mtW965eJ6SPJ3VxM8VGG6ilb3svCtbnK4QQggxtEiwxZnY4nmkc7q0xHl0A1a8QsEGbIvWjXNm4utyE20Ert3FJamhZg+a/M0KSe/Zeh2Xt2InhBBCiPpIsMWZ2OJ515ko+VOZE+kCV7gkqO5UQf3qJsY+g01fvZPtOKtsJHY/wNp/yR5nc4lt22tWntfWpxBCCNE+EmxxJrZ43oVlTqIbIDBNaLGStmZwiAC7a7kkkXrRvgjOG0tBJYQQQog2kGCLM7GFc952yfZfP8K2aCjYYFPXhGATQgghRGeQYIuTF+m/Htf2UmaDJiHjAOmgQueBJSe8/f7M9r5eqWBOQgghhPBIsEUwgfIXEyqv2tMZmzitb70f7f3+094v8982OIQ9HjlAJdiEEEKICpFgy4dE40UF21+s3NrBuXSDi1wi2EgZRWDbS6zcZGLu35XOSgghhBASbHWY4JK0SkVA2Pyzk5PpAvdaGeWS8BtvVzwXIYQQQmSQYMvnySbajuvYLLqEiTSSvsvBQAghhOhBJNjyKSrYcDS4qZMTEUIIIcRwI8GWz1NW/s/VJjgPuRMnhS7MRwghhBBDigRbDibC/jrh7fcJ7/HVBk2v7cZ8hBBCCDG8SLDV51HXWLBd142JCCGEEGJ4kWCrD4JtwzrHfzVymo+82K3JCCGEEGI4kWCrzwMNjmt1TQghhBAdR4KtPqyw4QX6sZzjN3RxLkIIIYQYUiTY6jBymo+8N+Ht9x+zp4tEDr9p5cEuT0kIIYQQQ4gEW2PucnHB9nMTdP/X7ckIIYQQYviQYGvMeCt7Rerv7PI8hBBCCDGkSLA15h4r/3G1f6u7KpiLEEIIIYYQCbYGjJzmI3+b8Pb799vTJTLVb1j9s1XNSQghhBDDhQRbMW52Uwq2+6uaiBBCCCGGDwm2YpDc/YjM6/uqmogQQgghhg8JtmL80goZDWbzr++pcC5CCCGEGDIk2AowcpqP/HfC2++Ps6e7WPm7lUcqnpIQQgghhggJtuJc7RLBdocJuH9VPRkhhBBCDA8SbMW528rLLhFuQgghhBBdQ4KtIGQ1mPD2+yfb07FVz0UIIYQQw4UEW3Mcjz1b1ZMQQgghxHDx/wcs6SLPPxwaAAAAAElFTkSuQmCC";

  var base64ImgLogo =
    "data:image/jpeg;base64, iVBORw0KGgoAAAANSUhEUgAAAMgAAAB0CAYAAADAUH2QAAAABGdBTUEAALGOfPtRkwAAACBjSFJNAACHDwAAjA8AAP1SAACBQAAAfXkAAOmLAAA85QAAGcxzPIV3AAAKL2lDQ1BJQ0MgUHJvZmlsZQAASMedlndUVNcWh8+9d3qhzTDSGXqTLjCA9C4gHQRRGGYGGMoAwwxNbIioQEQREQFFkKCAAaOhSKyIYiEoqGAPSBBQYjCKqKhkRtZKfHl57+Xl98e939pn73P32XuftS4AJE8fLi8FlgIgmSfgB3o401eFR9Cx/QAGeIABpgAwWempvkHuwUAkLzcXerrICfyL3gwBSPy+ZejpT6eD/0/SrFS+AADIX8TmbE46S8T5Ik7KFKSK7TMipsYkihlGiZkvSlDEcmKOW+Sln30W2VHM7GQeW8TinFPZyWwx94h4e4aQI2LER8QFGVxOpohvi1gzSZjMFfFbcWwyh5kOAIoktgs4rHgRm4iYxA8OdBHxcgBwpLgvOOYLFnCyBOJDuaSkZvO5cfECui5Lj25qbc2ge3IykzgCgaE/k5XI5LPpLinJqUxeNgCLZ/4sGXFt6aIiW5paW1oamhmZflGo/7r4NyXu7SK9CvjcM4jW94ftr/xS6gBgzIpqs+sPW8x+ADq2AiB3/w+b5iEAJEV9a7/xxXlo4nmJFwhSbYyNMzMzjbgclpG4oL/rfzr8DX3xPSPxdr+Xh+7KiWUKkwR0cd1YKUkpQj49PZXJ4tAN/zzE/zjwr/NYGsiJ5fA5PFFEqGjKuLw4Ubt5bK6Am8Kjc3n/qYn/MOxPWpxrkSj1nwA1yghI3aAC5Oc+gKIQARJ5UNz13/vmgw8F4psXpjqxOPefBf37rnCJ+JHOjfsc5xIYTGcJ+RmLa+JrCdCAACQBFcgDFaABdIEhMANWwBY4AjewAviBYBAO1gIWiAfJgA8yQS7YDApAEdgF9oJKUAPqQSNoASdABzgNLoDL4Dq4Ce6AB2AEjIPnYAa8AfMQBGEhMkSB5CFVSAsygMwgBmQPuUE+UCAUDkVDcRAPEkK50BaoCCqFKqFaqBH6FjoFXYCuQgPQPWgUmoJ+hd7DCEyCqbAyrA0bwwzYCfaGg+E1cBycBufA+fBOuAKug4/B7fAF+Dp8Bx6Bn8OzCECICA1RQwwRBuKC+CERSCzCRzYghUg5Uoe0IF1IL3ILGUGmkXcoDIqCoqMMUbYoT1QIioVKQ21AFaMqUUdR7age1C3UKGoG9QlNRiuhDdA2aC/0KnQcOhNdgC5HN6Db0JfQd9Dj6DcYDIaG0cFYYTwx4ZgEzDpMMeYAphVzHjOAGcPMYrFYeawB1g7rh2ViBdgC7H7sMew57CB2HPsWR8Sp4sxw7rgIHA+XhyvHNeHO4gZxE7h5vBReC2+D98Oz8dn4Enw9vgt/Az+OnydIE3QIdoRgQgJhM6GC0EK4RHhIeEUkEtWJ1sQAIpe4iVhBPE68QhwlviPJkPRJLqRIkpC0k3SEdJ50j/SKTCZrkx3JEWQBeSe5kXyR/Jj8VoIiYSThJcGW2ChRJdEuMSjxQhIvqSXpJLlWMkeyXPKk5A3JaSm8lLaUixRTaoNUldQpqWGpWWmKtKm0n3SydLF0k/RV6UkZrIy2jJsMWyZf5rDMRZkxCkLRoLhQWJQtlHrKJco4FUPVoXpRE6hF1G+o/dQZWRnZZbKhslmyVbJnZEdoCE2b5kVLopXQTtCGaO+XKC9xWsJZsmNJy5LBJXNyinKOchy5QrlWuTty7+Xp8m7yifK75TvkHymgFPQVAhQyFQ4qXFKYVqQq2iqyFAsVTyjeV4KV9JUCldYpHVbqU5pVVlH2UE5V3q98UXlahabiqJKgUqZyVmVKlaJqr8pVLVM9p/qMLkt3oifRK+g99Bk1JTVPNaFarVq/2ry6jnqIep56q/ojDYIGQyNWo0yjW2NGU1XTVzNXs1nzvhZei6EVr7VPq1drTltHO0x7m3aH9qSOnI6XTo5Os85DXbKug26abp3ubT2MHkMvUe+A3k19WN9CP16/Sv+GAWxgacA1OGAwsBS91Hopb2nd0mFDkqGTYYZhs+GoEc3IxyjPqMPohbGmcYTxbuNe408mFiZJJvUmD0xlTFeY5pl2mf5qpm/GMqsyu21ONnc332jeaf5ymcEyzrKDy+5aUCx8LbZZdFt8tLSy5Fu2WE5ZaVpFW1VbDTOoDH9GMeOKNdra2Xqj9WnrdzaWNgKbEza/2BraJto22U4u11nOWV6/fMxO3Y5pV2s3Yk+3j7Y/ZD/ioObAdKhzeOKo4ch2bHCccNJzSnA65vTC2cSZ79zmPOdi47Le5bwr4urhWuja7ybjFuJW6fbYXd09zr3ZfcbDwmOdx3lPtKe3527PYS9lL5ZXo9fMCqsV61f0eJO8g7wrvZ/46Pvwfbp8Yd8Vvnt8H67UWslb2eEH/Lz89vg98tfxT/P/PgAT4B9QFfA00DQwN7A3iBIUFdQU9CbYObgk+EGIbogwpDtUMjQytDF0Lsw1rDRsZJXxqvWrrocrhHPDOyOwEaERDRGzq91W7109HmkRWRA5tEZnTdaaq2sV1iatPRMlGcWMOhmNjg6Lbor+wPRj1jFnY7xiqmNmWC6sfaznbEd2GXuKY8cp5UzE2sWWxk7G2cXtiZuKd4gvj5/munAruS8TPBNqEuYS/RKPJC4khSW1JuOSo5NP8WR4ibyeFJWUrJSBVIPUgtSRNJu0vWkzfG9+QzqUvia9U0AV/Uz1CXWFW4WjGfYZVRlvM0MzT2ZJZ/Gy+rL1s3dkT+S453y9DrWOta47Vy13c+7oeqf1tRugDTEbujdqbMzfOL7JY9PRzYTNiZt/yDPJK817vSVsS1e+cv6m/LGtHlubCyQK+AXD22y31WxHbedu799hvmP/jk+F7MJrRSZF5UUfilnF174y/ariq4WdsTv7SyxLDu7C7OLtGtrtsPtoqXRpTunYHt897WX0ssKy13uj9l4tX1Zes4+wT7hvpMKnonO/5v5d+z9UxlfeqXKuaq1Wqt5RPXeAfWDwoOPBlhrlmqKa94e4h+7WetS212nXlR/GHM44/LQ+tL73a8bXjQ0KDUUNH4/wjowcDTza02jV2Nik1FTSDDcLm6eORR67+Y3rN50thi21rbTWouPguPD4s2+jvx064X2i+yTjZMt3Wt9Vt1HaCtuh9uz2mY74jpHO8M6BUytOdXfZdrV9b/T9kdNqp6vOyJ4pOUs4m3924VzOudnzqeenL8RdGOuO6n5wcdXF2z0BPf2XvC9duex++WKvU++5K3ZXTl+1uXrqGuNax3XL6+19Fn1tP1j80NZv2d9+w+pG503rm10DywfODjoMXrjleuvyba/b1++svDMwFDJ0dzhyeOQu++7kvaR7L+9n3J9/sOkh+mHhI6lH5Y+VHtf9qPdj64jlyJlR19G+J0FPHoyxxp7/lP7Th/H8p+Sn5ROqE42TZpOnp9ynbj5b/Wz8eerz+emCn6V/rn6h++K7Xxx/6ZtZNTP+kv9y4dfiV/Kvjrxe9rp71n/28ZvkN/NzhW/l3x59x3jX+z7s/cR85gfsh4qPeh+7Pnl/eriQvLDwG/eE8/s3BCkeAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAIXRFWHRDcmVhdGlvbiBUaW1lADIwMjM6MDQ6MDcgMTY6MDE6MzK8V4+2AAAk9klEQVR4Xu3dC7x9VVUv8D+EUqlJiqkZGj7ATE00FcS8eVUoJUUFzfc7AfNtmXlFUu9NE/KBAiaWJYqiZSmhllqmBkqIzxAfUWZEplZm3ZCUft+199zOvc7aa+9z/vv8/+ds1u/zGXu9155rrTnmGHPMMcbc48orr9yxLBx4yLF7XXzuqf893hwwYNtjz/FypxHm+OEsbjPaGjBgNbA0Bgn2DV1/tDpgwGpgmQxyjdC1R6sDBqwGlskgVw9972h1wIDVwDIZZK/QwCADVgrLZJDvCWGSAQNWBstkEPcaGGTASmGZDAKkyIABK4NlMsgeYxowYGWwbAZZtkQaMGC3YpkVmno1SJABK4VlMohxkIFBBqwUls0gg4o1YKWwzAr9/aGBQQasFJZZoa8ZGhhkwEphmRXaIOHAIANWCsuWINcarQ4YsBpYSkThgYcciznOC/1g6HYXn3vqP9s/YMB2x05LkDCH8Y+3hH48JKrwndn3fVkOGLDtsQwV6/+G7j1abXDn0O+ESYYxkQHbHjvFIGGCh2Txy6OtKTw4dPxodcCA7YsN90HCHAdn8WehWUFSbvzw9EfeNNocMGD7YUMMEub40Sx0yuclafiv0N3DJM4dMGDbYd0MEuaQmOHDIZ3yRfCPoTuFSb482hwwYPtgXX2QMIfBwLeGFmUOuGHoD3OtrCcDBmwrrLeT/urQvUar68IdQmeESZZhNRswYJdhIRUrFVtH/FdDz2t2bByvCT0r6tY3R5sDBmxtzGSQcWv/M6FHhe4TWpaKpOP+vhBV7S1hFtsDBmxJdDJImIMa9arQAc2OfrjBN0L/v9nascMo+g+EFhko1IE/NkzyR6PNAQO2FtYwSJjjHlm8O9SVwkeFZsH6SOjToc+FLm1LgdzjallwOzkwdKuQPsghoZuF2vhO6GG5x5tHmwMGbB10McjvZPHo0dYEHwj9n9CHU5E7dbKDnnx2w1AXnnzEzOkPcu87ZfEbof/V7Pgu3Peu4/UBA7YMZkmQd4VIASAtfioV+IowgX6JEXTn3DZEBSMp9gkViXNF6F9CXwl9IfSZ0AdD78M8uT/nxreHfi5U8NTc/5Xj9XUj9/y1LKh1J+Q+/9bs7EDOu04WDA2fy3mnjvc9LIuftB6QZqTkH+f4Rc2eYFzmE0dbDS4P/XXo7Tnv35s9Y+Tc62Xx5NBdQt7J34ZOzXne44BthjVm13xIHWit+ceaHTt2fCn7VHp4UYiK9YLQUSFMYtqDWh3DWD8UunXoyNBzQ1S2k0Lu/+0sMAx8PnSf7Nswc4zx+NATQw9vtmaDweGY0AOarREOD5FoGIuqeLfQx1PRn5ZlgfdkGxM6j1WPD9pnc94tsmyQ9Ztk8YnQj4V+K/SbIQ3EkPV+m6JzXCIV9qNZaFVZsS7Ph2fFgv3Gyz8OvTD0T83WCL8XOjlUVCymXAz1xmZrx47b+cm97pjFT4Qw2I/lv86xfwk4K6TydyL/y2iAid7W7JjGhSkH6fPc0H2z/ZjQr+cacS41fnt8HmbROOiHUT0LNAbUxaNDZ4XeEXpp6E9GhwdsN3QyCOSjXhl6T+gRIQwB1IdLQveNusRbl2oD52b7UaGnZL0wxGnZfl5Iq/7nIZLGfc8PcWL8/RBpsiwo47VTqQ8dba7B/w5h6M82W/3AtKTEjZutDqTs1DGSsbb03TL0V6PVAauAmQwyAxjk46n0Kgf8zXhZ69dFNfu78RIc11fZTJBcp4dmSRH7HV8EKjrmvazZmg2q1D+MVhtgjoeGSaliA1YA62UQfYv/HK02KK7udcf4P8bLGvbtk06+1ECbideFjkwFve5oc4Rs8wfTt+hSr2DvnLNv6EYh/aYzQidGSny9OfpdkFDXCx0Y0tmnJr64OTICier9XJjjP9vsGbCtsREJUruJFEvX18ZL+Op4WeNfx8tN7aymQmvN6fv6EDUeFzJqXwYz22DJEkfP4/gPQsUQ0QY1jnWOmvaM0C/mnhOVKusaip8OiYF5e5jk3aGbOjZge2JhBknrz9T5rJBWuuDC0DNDf9psjSD246mhDzVbI7wjZN+sCrpMnBb6hVTMZiQ/S+V+QqhPveKE6V3wAmBAsH5urm130g14up/kFI8IvSDn1J10THJ5iHQxQEoVPT/nMEwM2IbodDWpMa5gCK7Ix++/YEG4b+61lE567kVyaM212hjDCD8Xlvdm23gL65TxG+eyNP10thuv5Gyzvn0j279oG7IPgxjneHn2n5ZtkvJboTtku/SxnMccziy+b/ZPjYdAjisLhr1zjjdWvAHbCzMlSD7uMSEtvs6vgTH0nez7duiKDRKTMXJP27X+vhSkImJgYxCls2752tHqYsg9tPzUKOMafTCYKCfxDZqtFsZlIZ1+Is+62f2vAZuATgbJx7TfQFhXvLljBgY3QioTIpGacYlNqjjcZQ7Pvfl/GdGWlmhh5DrPfVCIJ0Af3F8jUluy2tAHIV12hXo5YMmYJUEOC+0/Wt1UcFGRGWWpSMvNUMBDWIfbgN28+JPvDVMUK5YURu8JsUa1GWufHC9WLCrZ74ZYuxrLXvb9TGgiTbIu8vIlodPH0mTANsMsBmH12VV40ni5bND9VdZF1CvPy4ql78LnyrjNoR2Mpb9hbISV64Ghp+ScOr0RE/E/hDEQi5j7vDP07NCAbYguZ0WV6kuhYsLdFbhtKtqnxuvbGnl/pKKsL17s54t0GbA90cUgPu7rQ0yTu6JjaRCRwyKX+gEDthRmmnnDKDrTTKQsQtzEl41PhoypvCHMwT1+wIAth0XGQR6bRT04uDNgyTkz9JowBY/h3YY8Fzd1EY+fSllqv7GlIPc3vmKs5fDcX2MwYBtiEQYxwHbuaGvDUAG5wnMXX6q0SPkYGriow9m5/8yIxhq5zoAhd/wn5ZpTmp1LRO6vc35EaGpwcTNw0JPPxux1rrKvXnjyEbUnwxrkmrtnUbv+cEIV3DWgwiwrVo2dGe3miiKR9c1TSU5aNnOMwZggQhFdVaddEABW3gHC+PMgmKu+RuzPgBYWYZCNzBp1Qeh+Ia2ncYiFWvVdDEkieNye3WxtUUQS3T701hB/sgG7GIswCA/eRXFx6OjQHcMUoun69bfdiJTti6F3h5i0tzIM2nKr7/JqGLDJWIRBOv2MWpAXi/v3bVLh3raVGWPAgPVgEQaZ57D3h6FbhSleFirJHTrBZT50WOj0UNfEOwO2AfLtrhX6odBul2opw16h64bWHWuUa64Rul5o7/GuNVjEisWf6f6jrSlww+Bizh+pFymAZA/HhmQVKaG3H7rw5CN+ary+YaR8Hq4krvuBlGeN23kXcp1sJqxM+kgly8oUco7QW3H2sp6YC4WXL5VMp/ZlIYktqJTvzD2mEjPk2ikrVrb5eB0X4vZujOmSkMblFTk+NdpelQ1K0j1llDEF/iPX/Mp43fvlylJ7Rn8g71bg1kzkGgaU2gX/2FzDPacTOZ/TJ7cgKZ/KvDDeB4dOfm8n5/q/t7ONXCsEufZruzzncstZg5z721mIAC1QrinrWs4RpyO1EgMQ6x1HWPAeuQsxqx+T69Y4iOZaGtEvhRg2DIqD5/A99Ed/M9dN1O5FJMjNx8saUtnoZ/QyRwpzYOgNWRW7/pxQHZd+2xxrgpp2E1RuDoe3abZaSCXFzCokxr5RiCuM7R8JsRL9ZUgldA+VeBb2yL2kcRWNqEKKM/ExeAv/v9Bf5Hg773EpG8IcoDEp+6Q52iXIN9o7pNLyP3toqJ40Sf2RtEKFuzjneVddYGlkJSvUN0OA0Oj63CkjUf7D/8km490JbivMATw/vGOJQsTvTCHXaujUXd2BwhzgOWT9FNT36ZxXsvj0M0g+nONtBtEy3iXMMTM7SP7ghiGZ3BVGYeuHKNCqzMwasjuR51YpRSBq6Xnj3jDPa6YsHxazkAQiBjH9PKg0QoBFIO6XexwWMtEpb2mDpZir7cxIOjGOIOmVQHb9sm+RnMk7jXxD340G0Q5h7gIT+ym5xvjSpiD3Vh+ld2qr/bQZzqZFxf9apMDU8ESulWCDhKi9QpzD87tmJgz51pzfNJy9DBKoDPXYgmyE988H1ilfAw8QIvowzy+ESiTiLCj0VsSvh1QOA5u/EpqI6qx/O+Q9qAiL6OA8EZ6Qa84ITfTZrIshEQtPvD8mTDmRpjn2n6GvomwW9eubZV+onUyijVvnO7yzj3LOIrHyGoB6BmPl1/BhanXjniHzVNZ4Ye7fq97tBDQspEaBd/eg0LXDEBKKkCDK1tVw+WZ1CDWVdN9cp8HRfxE67n6gzr/UyjwGqVuqF+fDHBfqHDjMS/HCORzKkrho2pstxyCpqFonYt5zdiVuKKA2lWQUfZCUrnMi0+ynvxe1rSTlWwZkddGH6aPeb5TvKe6+LdlemApFt/9Y6NIQ939m6DonAUY3NfhmoC05/zZleGuoqdhZ/ndI2aZco/IsVNY6H/QZOec5oeb7ZflfIQOn9XWMSTeexyAlaOol+Zgz1YncSIeHO8V6E1BTU7YaqFc+8gV55pk+WjlGqkiINw+zUg0VSL8K86yFuxo60XXfSHzLmhH6VCyDwHT32tpzl9SJzQi4a3e6fzT/8+jQvL6svkwNDrhd4CdY4J73mMcg+gii4SYWkxoKFtLKqgQbSemzFVUsDozw8fGyD5ME1z2Yd58SlLXMORylJuIp0Efz3H6aJBcVzgkzdJrxs997+OJoawLq0LLBMFJrMOqv8OrPph4eH+qaXgPaRpQ759xj2pT9LHU1bjWPQaTw6Yz4yw31L4gkKW7mcfAsbEUGoVrAvKyKUOcDm4WuPGE1it4771usBxel0j6kj3LOPA/mtgGl04RboT2L8TJVxgYpt/9o+gYtUL0k7ft86uXbQ+3+lf5JDffQJ2lTW0Lu3/tRIjnOCXWZy5jtTKG2iHWjD9fJvebNtb6rUSxunX2tFkrl7sMi99mKaEeUdlkia7SP90Wk9jWoLId9YM17ZKgrXMJ9qYYfSr2qPUA26sR6zXW3WvljksPYRtfg4UZgMG4roageiwSJsYCsKtqWMlarPrRzL/dZ2oytrGGS7MNkvQ1mpMiVoTeEqHDUYZKjLb0MNEpyWNA2phi3YX6fR6dsRKyLnTCCuSwUnX+rwEAemN5gHm4/Xq4i2kFebf18glRszNHulNfXt7251buiytbQ75knQSYIk3wudEJW1aG2waT20jC6XuP8XGf2gXn0jnUxSF7E07MwvrFMbLXcte8PUYsOPfCQY5spG7qQY/TazbL319hdjp/tiVVvle/PzaQLxr5qiWCWrloF4v7TVtW70rG6z7qRimysyABijTqfwnvHy4JndEmwGjnejJkszCC5wChyVwdpo9B5ZW77/WZriyB9LnOIqBxasqm8uy2w9S/c2u0EZLSEXfFfE6TSca1px8q8ST0olStLqpJGs+14emKun0iNrOurFT+yghfl2qYByvJqIcMIBv1mIudwTHxaaEr9zTYLIJ+4GrVVTW7o2sggAvU1uW5qLCjbrLJ3Cxm3erl9CzFILtDh0e+YNzI+D14UnyQ5pX44L+6JofMd2GIwSq5VekokxS+FJu8p61cPcT+RS4u5dLNRrGmbYTadB3p4bc0jNTll/mPqBFWUe4cBtroeGVnvmlKvPVhq8O7vcx/uSBolvlXQF1yHMbjhXJbrPho6M6SB5cwohLiGnAANUsdILz5stTQWgPblXP/u0Bkh83Iqh8FuVr7mmeYySC7UWnBK3BlrExHrwQ5IYY8I/UGo1zV+gzgvlfdTPWQKtrmIFOEqozWTksisvJfkWomxuWjoEGoxfdASq7+ZapDYcirfUfn/F4fuF3pqaNONG/lGnpU7SdskrC4w0bejTY2sH5nruio5M2o79xlXHYPFpT+isvOUnoUiOVjIqGg/HzJI3VaF9R/4kE2QbVLEWEdd75Sf5zSXH4OJa4wui0gQXq3cCTYCapTW+CYp4DNC7cGkZcPLNnnoLGrbw2ciTELSuYZLiZfKw5O7gqjJB+Y49at82K5Jg5aC/I9KSv3AhFw/uMgT/7vEYTHfTAvP/4nUnDWmU3zvDs/5nX562U9VVBlNW9duUEgivlAapT4JAjyhZ4FUe3j+i+Rbg+yn0hs0xDxFdW2D9c3gY9Od6I0HifTAUR5+EZNnDQNo/uDVKdS8vLjbFmnFuYEbC3pwKnK7k7hU5L+4ovi4KhAfrovyn5spudYg9YEZVqPBYmVsATMYlFxXw5f7GETEdDrCpNMFucea8bZZyPUkBglGkikTDeWvc48+5plC7qHfogwscO6hngrLYBmbMOk8BpGqh+62KPjKvCL0kvzJIo58PjwxZ4JNTn1bPT58Cim71pXUukXKPi8T/IBtiJkMEuYQB0Jk9Y2I1qA7PnMRLk7F0q/RqdInkL1Ra/TYVDKibVsgz6A1N/2alnwrOl0OWAL6+iD03UWYQ6t/nzDGA+YxRyoVC9Cjs6qzpkNH5yxuAFtmRH1czpl28hwj9XQ6QezIgBVFpwSJ9NCZpRvOCwgSdafz3RsHrsJlIXCIH80sJzZ+X5NQx92JlJflhqrI/ZkViUs6HZXOa3CQqwIJ+8aUWcTkgBXFLAnCxt/HHGZzPSqM8YQ+5khF2yuEMXT0tbh9Hp6dseG7CcZ7MIBwV3Z9liR9KhYsEXXGhXgxs/ANWGHMkiBUINaKLhgRfWAYo9dyEcYQqnlSaD2q03XSIm+JTO8pPwuL4CnvgaWDKqhsfIzek3J2mjMHrBbWMEiYQ4VoD+gUNC7uYY6Zdv9ULC2vsQM27/Xibql4HxyvDxiw2xA+kE7qpl0MYsDGNGRtCCY5PszRafYKY1DXmIR1Wjc68Y6pm2fmZhowYDOQOq+PTDBwf2GdtLT9tK4+SNtDlZvD48MYz+thDkkHeEzq2O7MrFS7ZHR4wIAW7hTiV6d/ySNAGIM8YKd1MUjthmw4/ugwxswJdMIcLD4SNrSdxTaCrRYbMuAqgNRvlkoJ50rSBhbLxxEIUwwSUcPKVJwSMYexjZnOY2EOPkJ8a5YVWbcVY9QHXAWQes57m+cIPDvbzZjeVB8kDMIp0RzhfFEwB+/VNQhjMIOKLFx28BR3+GulH1KSpa0EDr7jnY477/yPrnsWq/H30IjJY/zNbMt3RcJ/I9t/mW26cldQ11+E+G51pRIi7eWz7UrY/C+5r6mrldm9v5xyN+7u2fbND822ezfIPubum2afbCO2pVO9NNvcxhtknzLfJPs+lnUuRX+e9SaWP9vUcSq9cz6d/fIFT5DjfKRoKO/PsW9l27MqVxufyHFBWq4RFsByemnIdU1OgOwXmFdUeJWe2f5jOT7x7s37VB6xQIflPTSM0VaxyjjFcT3MYXxEmp9lMwcoz1aLUV8G6qRl6wEXbXEKQgWAGmD71c3WyOXedpuYpbl2dx1Tgd7Y2ldIbEeBe785FavUEQzFObOGsaCzck7ROjxnO9mcKMHy/PR8lV6FxehSIjnGGfYl2cf6WcNQgVALLu2AQVhHEa9mLurWb5Brrxayj1bjflzYP5x9xdFWmDgDlLBe4cNSWX0gxyc8kDqvYX5wYQ5oMwgOelVO6Jx8P8zhJXEV7szMvSSspJqVD3Hd0D1Djct9lvuFJq48We9LtPa4tG5mw5oFnUsx2IXqJAZU4PqYzqfKryKVuHHx3LaL+0yBXGedaZ9SXg0liYB5DQbDGaEH5FgTWJcldx0VU7BdG/q1j0gL/uwQ447Kvn+uqSWi+6rUTRxPzvts6Okomxxjm/UQyaOcl2X9yNDLQlyaRETW2THfm/0nhJ4fknTE8001yKn7U8km2gxi1LjOBjFBmIMpjOTo+1DLwCoyCMn8tJB3+PpUAiZEFUIK0IZZslAR+sCtpyvRAVA7eD+g++Ujl+kgwASf5Rj69xzXCMpNy8MBzrMdUsFrqIhPT/m6ErKpYJjPNY/JOXum0okXEYuOcQBDfnK8f4KcS935nuxv1DnI+ndC9ynn5hxSaf9su/81sj2vXniXbUbEhM07HkMjdfPQASGzdgm57c33NcUgeUGfDq0JJAlzOI9Yrv9ss7CKDGIUXst1TpbPD2kZDbqW1ElCPDvz947hQ1ObZjlGOkb9Qm3PYkxVjqF2o9gHlZXfmf9vO296Bgxiv0pWBoapYdQb4IrTZQFVponHRCrri0Pnj0mfA2TDf1e29XOo+/OiQUmDtheGuKQ646dGScMgbJjEuXu+Sa8f4aIvSzQZjttM0PuI/0ks8QrhS/kQJYEc7+frZ7uJl0kF4Bk8b6ptagIXn/ZUFAWvTMN20JjaDp9nV8fQrEi6TqScwmB1gCdxQSmzzr+GzDwlLD863fo8IJH1HXMOVUk/o51RBLgp3SznlEQU+jKkDQNCkZKYy/O6vxRMD8r5xfO7C9Kfksw1+PcVKQlvzPOox4wJcmfNzYc8l0EiPeiQnWrXkqDCqAA3u/jcU+8aaqebWQXcMh+3DKD6iJweQeUTuvupfLjvmhPXQrSdCjMr6u649FHOrajO13Xv1rHS4V0PdLTNiVJAv39lynw0yrrONKbYL9saAs/FkPC2bDcWqxrZp3EwfPCaXHPtbLMkGWxWca/IPg3GV7L/qFD5D9azvnxsEkWckGuplJhYXw9zNdlJauR+JA2J9LqcV0+JsAa9DBLmMAvPrEzYOwMvjbrhxe4fpnh+qLE7ryh0mk/Kx2Dh0RIXky/LkcpGfe2CiEWzKUnrT4LoSNsu0YuyedjmXe1DF9JJ1uo7xkxbH6tjfKhGzpmYZSu4dyNtUqGoWjK4l0z0+jyTTOg5roJ7pqJmvT5E1WsHwGnNS0NgajsNxfvyXjyna1RyDaRB57ahiCHCtBQFU4nDUwbBa5j4tbmfdcakV2V/mfpN3PukL5T9spfoU3v/M7HGF6sgzEG31GnfqImyC1oOOuopYYjNTuCwpZCPptIaUP2nfJzmpWefd3xmtmXnGLAF0ccg9MtOc+8GYNCG6/trwxi9naKrCsIcVAHv+CNhkKkUNQO2DjoZJMyhoySfadco7XpAzMtA+LowRm16vMojDMK6sk+YY940BAN2I2YxiBFVNvCNwogky9dJYYxNyxk1YMBmYw2DhDlMnEJ6dPnqLAKdrKeEMbZVCp8BA7rQZcViKdkIc1Cnjg5jHDkwx4BVwZQEifQwvM+8Ny+bSRtGgZ8cxpg3PfGAAdsKbQki4/V6mMNQvjy1DxuYY8AqYiJBIj0wi9ykc4ffx5D47VFhDBPiDxiwkqglCF+YRZjDKDiHu8MG5hiw6qgZZJF5B6lRPxvGeEFojY/NgAGrhkbFinpVXJb7ZjJl+v25MEZ7QsQBA1YWRYJwJ+5jDlkfDhmYY8BVDYVBSpBKF3icHh7mGKxUA65yKCqWiK2uaEFJAwz+zZz95+t3OJibs3jqX73OBec1WSmyT+wCD9W3ZB835k1D/ktMsSTTh4YE1Aj5fFb+t0mfmuPir8UZFHDhNr3a6TnnyhynXppzUIScIBoDnsJbT8rxNf2snC967/tybN3eyLlWzLcQgn/N9aII7ZNUoLi7n5P9J2dfmWW3QJkFVL0sx7+V446142acw/v6VTmnCc7KeZIT8IUzkxKXdMFLv5zjO2VcyX1FDMpq/6Tci+VzIeQ642zKcFau8802hNxHetq/yz02PbP+nuP+hyTNbTDjmlps3tRYmEIo4zNspPDuJwiIVJqkiNkM5L+kcZFyRpSYmAYqoOmqP5xjJfRUVJvyiTEQK32/kBgXMeIgTlsYJudBEW0+ook7xT90AcOLodgIMLGYiZ9P+cp8iWIr7FPGUmbpfpCUOEiZlZF/G3Cdd345x7M5R3CQOSG9G4xH+t81VGJGHho6e/yNdgY8kf1/exLPeVBuDYQ0PzsDMfwas00HFUtAfrvA0rFwGVnEA1daFh6pD8qLFz+sEgqVfHNpXbL/DqFHhO4VatK+QNYPCE2i37K+f+gnQ3uGrjFe3zd0cKiOkitQYXgePzP/dVBIShuDnT4cU3SNG+c4Fxpx2VrYEiiDuWRqv0WOq2yyO3LJxzhTSBmYwQX6K98kP1PWfzD0gNBDQyLj+qD15sxZrsfAXdO3fTTlIalIRf1DsTTm967xnvE5Bnd9R1LEjF2goVDWx+e4QCPPJXjI80/KXiNlv9H4GTAwn7wJbIceFhLGOmGwbO8d8p1uELpt6OGh64euHvJODg8VVV7AEmYuaYxcf8uQunHf0NS85dm+/fjYvUP1ALasOpNsKzm2V+ieoUeGpp7Ndki92i+k/N73wlBwL6zGV0KYY6HJN/PySRitG7EvjFEFNfponwJqrUV4iTUXLP/B7BPZBtSzOpu70FvzpqvIQlOtC5skJUqCgwbje4i/xpx1WKUoNpWknWOpQcorMk9/qm4UVEJMvGeOk0RUkqn/G8MEQJjQs57v/JC8riLthJlSlb6QfX1hrZLySbdTPqQlydUH79g75bkwC+1zSiVWya6Z53JMxJ1Y8qloPMg5wlxJYM8gWvDz2XePLMsx0/HJMKKsdWYbrbnv5DrHZBY5LyRazzuR2KF8CwFjzpWTyn01QqIJ1Q0q48XZ14zFZamBuyDkGJX4E9lXGEjcexOtON7HiGSfxtp3qROgU7nl4yJFlf8jOW7i1YWAQeqJa3w8fY71xigorLBSH0DF+qN8kM+kIPo1GIao1zprObxsmTIWhRbeg0noUEOLKHz0r/JfTV8h/8caR+/W2rbd7LVUtw7RWzFH0Z1VBvehv1+W4z4IBunSrX00zKoyqmgqnawd4s3p5RgT852e+5hFdRaopbKIgxZNRWhDy/fPKOukjopwvAMV7lGdc0kIUxTdXoXRYgtt/VrOeX+WpObX8766Gj8qJRWIBuAbagQeEgLZVDyP7+Y5u9IAUZ0wjspsXYtPDVP2x+b/3buNZ4b05TCZLCbijx6Vcz2HPAgaT30+DCVVUFfDw7lWo2VGAnVMI/zE3IP6WUD7EOpsyj/fbI12MAsYpAlyH+N5YY519xvywol26g692ost6WnEnMNzc44YYA+q4pb9i+DMXPvIkJaoRhHbtRooUYCXijBVDf+v466F8wEaqZP7anUYFBzfJ+RDSSggS98Ucq74buX/TtbFV1NDSLp3ZPtNIYnKSv4qDcEsaGkxAD2a+tQlQfwPVRf5LxVM8oQaVMFyDilG8jZzhKcsJIk+D4anQlJtRHVelP+tv3mBeHnMQT0tagj1yf9qdD6Ze54YMt21d9bGu3IMUzLsACOINLYYU7lK0oo2MJvvRiO4Ua6hRRTpRzqLTfLer5djXQYfWoT+FSORbyhDCtR17Nwce0NIqiXRrXUqoF6oZCWjn1a+dAI3gpL/6DMpCLEGJSKxsZpkv5ZXq1ZSuyyCkiigjeJSX2ck1IqoIE0+2RaofF4ei9XBKcskzDXrrG1aHx1brZRB0yNSOea53hQ1rXm+MXwA6HtGEkTLqGOtknc940Up073GRKJpGenirivQT2nOybp8u9QX/YdGhc3+z4VYFBkeVHpqj2fUWW9DRdM4UkdqPV7F1ujV2Rq7whlKjtuS3si3hknu2w7QOHiP61ux8F2Sst8/ZaYRkHayj2i8MMYXcwzDt+EbfCXXlP/pev8YqKCvPGuAQXSs9Ts4HhI/GwUpUi/Bw0NjnckD4lytZnnZ/k9nrnTcu7LEd5YpL0RfQct751zfdOCzjx5LBSoWohpMpC8KvTRUGFiZvPhLQ1fL/m+GSI8irVSMPmAkH7NO1lZSWdYVqg36sA8llxRmaVTEOSitKim3Bim39+QcLf618jzHh64I3TfHSDz9wNI57nquXwtRK9WHWpWhjmHiemqKLhVrXUi5qGwYmQpN3TwhRC07LsdUevVIHwhTyHaCsUuK0xq6Az+Sa4pFbZH3vzAwiMKI5aDHLhusJj7+KXkAIbzEs49jCVoizHFajjOtagnXAy9VhXhfrj8xRP8m5vWlFoW8tJj2HGUMyROrn4K5u/ohngdT+1ikIbs+S81JIX0UfS79Aa15J1JZfXydU5KhS72CW+R+Z46JyujdkDQlpxbcrjpHGk8tvz6ZsRx9qvJunxsiPal/4Fgb+mHqA0YoM4ztMWY8quPNcg/f0X0km1gGSCsNkj6L9+2/VGyVXWMnzghjFInVVen1IRlZzkrZ1LGSyI46tdPwQn4vzFEq7FKRl6vzqXNEV6dLahGIUjmOwD6MqdOkJenMKD8Lub/z3Z+Oq8Nn/IU+vp5BKB1PTGXcRnl0aonpo3L/oi7UoFf7kCUdp7JrnY0DYViV84Ezrq1RGKOrgw4aLuoFMtBpXOrI1n0xdjlHy6mDrCPq3WAq/QpS2/R5dHvq6HNyrCvbIabQESZdtey0CmZbz0gtxdDUVybjnZ4mL2XQx6L++S/WrjK+dEKOYRb9LZLKN1Y2DdmaJHABSyhLqQbE92NmPzb3UA92GnsccPAxe4dBarVo6chLJk61Epel4FOmyhzD/Y59MceK3rou5B4qEx38q7kHc+S6kXuwpKgg1IlP5D4zK/i4zN9fP0v2qXxa4S9k/yIq0y5ByuXdMyRoRDxXrY9PIecyGFA1i2o8QY6R1Crs3+T4eiR0L3Jf78x9L899Sd4Jcsx79l6/kWO9KlPO1d+lHl6Sc9sWzA1ix47/AS7h8vihBrsUAAAAAElFTkSuQmCC";

  function addWaterMark(doc) {
    var totalPages = doc.internal.getNumberOfPages();

    for (let i = 2; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setTextColor(10);
      doc.setFontSize(20);
      doc.setFillColor(255, 0, 0); // Set fill color to red
      doc.saveGraphicsState();
      doc.setGState(new doc.GState({ opacity: 0.6 }));
      doc.addImage(base64Img, "JPEG", 180, 120);
      doc.restoreGraphicsState();
    }

    return doc;
  }

  const downloadPDF = (data) => {
    const unit = "pt";
    const size = "A4"; // Use A1, A2, A3 or A4
    const orientation = "landscape"; // portrait or landscape
    var doc = new jsPDF(orientation, unit, size);
    doc.setFontSize(15);
    doc.addImage(base64ImgLogo, "PNG", 40, 20);
    // doc.addImage(base64Img, "JPEG", 10, 10, 200, 100);
    const title = "Estimated Medical Colleges";
    doc.text("Name :", 40, 140);
    doc.text(StudentName, 200, 140);
    doc.text("Passing State 12th :", 450, 140);
    doc.text(studentUserData.student.state12th.name, 600, 140);

    doc.text("Passing State 10th :", 40, 160);
    doc.text(studentUserData.student.state10th.name, 200, 160);
    doc.text("Domicile State :", 450, 160);
    doc.text(studentUserData.student.address.state.name, 600, 160);

    doc.text("NEET Category :", 40, 180);
    doc.text(studentUserData.student.neet_category.category, 200, 180);
    doc.text("State Category :", 450, 180);
    doc.text(studentUserData.student.state_category.category, 600, 180);

    doc.text("Minority :", 40, 200);
    doc.text(minorityValue, 200, 200);
    doc.text("Quota :", 450, 200);
    doc.text(quotaValue, 600, 200);

    if (studentRankStoreStr !== "null") {
      doc.text("Rank :", 40, 220);
      doc.text(studentRankStoreStr, 200, 220);
    }

    if (marks !== "null") {
      doc.text("Marks :", 40, 220);
      doc.text(marks, 200, 220);
      doc.text("Rank Minimum :", 450, 220);
      doc.text(minRankValue, 600, 220);

      doc.text("Rank Maximum :", 40, 240);
      doc.text(maxRankValue, 200, 240);
    }
    doc.text("Dear " + StudentName + ",", 40, 280);
    doc.text(
      `Thank You for taking the first step in right direction towards your MBBS Admission in ${new Date().getFullYear()}. You have unlocked the power of most advanced data analytics to get MBBS admission in your dream medical college in India.`,
      40,
      310,
      { maxWidth: 750, align: "justify" }
    );

    doc.text(
      `MBBS Lighthouse gives you the most comprehensive and integrated MBBS admission possibility in ${collegeDataCount} medical colleges. Before you read the report, it is important to understand the content of report to optimize the results.`,
      40,
      360,
      { maxWidth: 750, align: "justify" }
    );

    doc.text(
      "The detailed " +
        (marks && marks !== "null" ? "marks" : "rank") +
        " based report contains the following details: ",
      40,
      400,
      { maxWidth: 750, align: "justify" }
    );
    doc.text("1. Name of the Medical college", 40, 430, {
      maxWidth: 750,
      align: "justify",
    });
    doc.text("2. State", 40, 450, {
      maxWidth: 750,
      align: "justify",
    });
    doc.text("3. Institution type: Government, Private, Deemed", 40, 470, {
      maxWidth: 750,
      align: "justify",
    });
    doc.text("4. Year of Inception of college (YOP)", 40, 490, {
      maxWidth: 750,
      align: "justify",
    });
    doc.text("5. MCC or State", 40, 510, {
      maxWidth: 750,
      align: "justify",
    });
    doc.text("6. Seat Type: Government, Management, NRI, Private", 40, 530, {
      maxWidth: 750,
      align: "justify",
    });
    doc.text(
      `7. ${new Date().getFullYear() - 1} Cut off ` +
        (marks && marks !== "null" ? "marks" : "rank"),
      40,
      550,
      { maxWidth: 750, align: "justify" }
    );
    doc.text("8. Tuition Fees per annum", 40, 570, {
      maxWidth: 750,
      align: "justify",
    });
    doc.addPage();
    doc.text("9. Total Fee budget for MBBS course", 40, 30, {
      maxWidth: 750,
      align: "justify",
    });
    doc.text(
      "These details will guide you to the best medical college as per your NEET Score, domicile, category, quota and fee budget. You will be able to decide on your admission strategy on the basis of these details. ",
      40,
      70,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      `Disclaimer: Kindly note that data is derived from ${
        new Date().getFullYear() - 1
      } MCC and 32 State admission counselling. There are new medical colleges added in the year ${new Date().getFullYear()} and increase in seats also. Further the fee data is liable to change due to Fee Regulatory Committees in many states.  `,
      40,
      120,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      "To optimize your medical admission counselling, you shall take the following steps:",
      40,
      190,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      `1. The Medical colleges are arranged as per descending order of cut off rank in ${
        new Date().getFullYear() - 1
      }.`,
      40,
      215,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      "2. The counselling type is mentioned to guide you that if you want to take admission in that medical college, then you will have to participate in the respective state counselling.",
      40,
      240,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      "3. You can use filters to search college list on basis of college, state, seat type, institution type and total fee. For example, if you want to see only government colleges, you can use filter of institution type.",
      40,
      280,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      `4. Please note that this admission possibility college list is NOT a college choice list. There will be new medical colleges added in ${new Date().getFullYear()} and you need to factor in those colleges in your predictive analysis and college choice list.`,
      40,
      320,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      "5. While every care has been taken to ensure the correctness and accuracy of data, NEET Navigator and MBBS Lighthouse can not be held responsible for any technical glitch and/or error in data or results. You are advised to maintain due diligence while analyzing and using the results for counselling decisions.",
      40,
      360,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      "6. In Army college of medical sciences, Delhi, open seats are only for children of Army personnel. Wards of other armed forces/para military forces are not eligible for open category seats.",
      40,
      420,
      { maxWidth: 750, align: "justify" }
    );
    doc.text(
      "7. The material and information contained on this website is for general information purposes only. You should not rely upon the material or information on the website as a basis for making any business, legal or any other decisions. Whilst we endeavour to keep the information up to date and correct. Neet Navigator makes no representation or warranties of any kind, express or implied about the completeness, accuracy, reliability, suitability or availability with respect to the website or the information, product, service or related graphics/ data contained on the website for any purpose. Any reliance you place on such material is therefore strictly at your own risk.",
      40,
      470,
      { maxWidth: 750, align: "justify" }
    );

    doc.addPage();
    doc.text(title, 340, 40);
    doc.autoTable({
      startY: 70,
      theme: "grid",
      headStyles: {
        valign: "middle",
        halign: "center",
      },
      styles: {
        overflow: "linebreak",
        fontSize: 12,
        valign: "middle",
        halign: "center",
      },
      columns: headings.map((heading) => ({
        ...heading,
        dataKey: heading.field,
      })),
      body: data,
      columnStyles: {
        0: { columnWidth: 170 }, // Width of the first column 200
        1: { columnWidth: 100 }, // Width of the second column 300
        2: { columnWidth: 80 }, // Width of the third column 380
        3: { columnWidth: 40 }, // Width of the third column 420
        4: { columnWidth: 60 }, // Width of the third column 500
        5: { columnWidth: 80 }, // Width of the third column 580
        6: { columnWidth: 60 }, // Width of the third column 630
        7: { columnWidth: 90 }, // Width of the third column 700
        8: { columnWidth: 90 }, // Width of the third column 800     750
      },
    });
    doc = addWaterMark(doc);
    doc.save(`MBBS LH ${StudentName} Feature Medical Colleges.pdf`);
  };

  const ExportPDF = ({ onExportPdf }) => (
    <Button
      className="move-btn move-btn-re"
      onClick={(e) => onExportPdf(e.target.value)}
      style={{ color: "#36bb20" }}
    >
      <PrintIcon />
    </Button>
  );

  const CustomTitle = ({ title }) => (
    <div>
      <div>
        <div data-tag="allowRowEvents">{title}</div>
      </div>
    </div>
  );

  const columns = useMemo(
    () => [
      {
        name: "College Name",
        sortable: true,
        width: "250px",
        cell: (row) => <CustomTitle title={row.CollegeName} />,
        selector: (row) => row.CollegeName,
      },
      {
        name: "State",
        sortable: true,
        width: "140px",
        selector: (row) => row.State,
      },
      {
        name: "Institution Type",
        sortable: true,
        width: "180px",
        selector: (row) => row.InstitutionType,
      },
      {
        name: "YOP",
        sortable: true,
        width: "90px",
        selector: (row) => row.YearOfInception,
      },
      {
        name: "Counselling Type",
        sortable: true,
        width: "190px",
        cell: (row) => <CustomTitle title={row.CounsellingSeat} />,
        selector: (row) => row.CounsellingSeat,
      },
      {
        name: "Seat Type",
        sortable: true,
        width: "150px",
        selector: (row) => row.SeatType,
      },
      {
        name: marks && marks !== "null" ? "Cut off Marks" : "Cut off Rank",
        sortable: true,
        width: "160px",
        selector: (row) =>
          marks && marks !== "null" ? row.MarksMax : row.RankMax,
      },
      {
        name: "Annual Fee",
        sortable: true,
        width: "150px",
        selector: (row) => row.TuitionFee,
      },
      {
        name: "Total Course Fee",
        sortable: true,
        width: "150px",
        selector: (row) => row.TotalFee,
      },
      {
        name: "Fee Range",
        sortable: true,
        width: "200px",
        selector: (row) => row.FeeRange,
      },
    ],
    []
  );

  const buildCollegeData = (item) => {
    return {
      CollegeName: item.college.name,
      State: item.college.state.name,
      YearOfInception: item.college.yearOfInception.split("-")[0],
      SeatType: item.college.seat_type.seatType,
      InstitutionType: item.college.institution_type.institutionType,
      CounsellingSeat: item.college.counselling_seat.counsellingSeat,
      FeeRange: item.college.fee_range
        ? item.college.fee_range.feeRange
        : "None",
      TuitionFee: item.college.tuitionFee.toLocaleString("en-US"),
      TotalFee: item.college.totalFee.toLocaleString("en-US"),
      MarksMax: item.marks_max,
      RankMax: item.rank_max,
      Counselling: "Round " + item.round,
      ...item,
    };
  };
  async function getData() {
    marks !== "null" && 
      getFindByMarks(marks, selectedStates)
      .then((response) => {
        if (!response.data.error) {
          setCollegeData(response.data.result.map(buildCollegeData));
        }
      })
      .catch((err) => console.log(err))
      .finally(() => console.log(false));
    rank !== "null" && paymentSuccessStatus === true &&
      getFindByRank(rank)
      .then((response) => {
        if (!response.data.error) {
          setCollegeData(response.data.result.map(buildCollegeData));
        }
      })
      .catch((err) => console.log(err))
      .finally(() => console.log(false));
  }
  async function getUserData() {
    findUser(userId)
      .then((response) => {
        setStudentUserData(response.data.result);
      })
      .catch((err) => {
        console.error("error", err);
      });
  }
  async function getCollegeDataCount() {
    getCollegeCount()
      .then((response) => {
        if (!response.data.error) {
          setCollegeDataCount(response.data.result);
        }
      })
      .catch((err) => {
        console.error("error", err);
      });
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    getUserData();
    getData();
    getCollegeDataCount();
  }, []);

  const [filterText1, setFilterText1] = React.useState("");
  const [filterText2, setFilterText2] = React.useState("");
  const [filterText3, setFilterText3] = React.useState("");
  const [filterText4, setFilterText4] = React.useState("");
  const [filterText5, setFilterText5] = React.useState("");
  const [resetPaginationToggle1, setResetPaginationToggle1] =
    React.useState(false);
  const [resetPaginationToggle2, setResetPaginationToggle2] =
    React.useState(false);
  const [resetPaginationToggle3, setResetPaginationToggle3] =
    React.useState(false);
  const [resetPaginationToggle4, setResetPaginationToggle4] =
    React.useState(false);
  const [resetPaginationToggle5, setResetPaginationToggle5] =
    React.useState(false);

  const filteredItems1 = collegeData.filter(
    (item) =>
      item.CollegeName &&
      item.CollegeName.toLowerCase().includes(filterText1.toLowerCase())
  );
  const filteredItems2 = filterText2
    ? filteredItems1.filter(
        (item) =>
          item.SeatType &&
          item.SeatType.toLowerCase() === filterText2.toLowerCase()
      )
    : filteredItems1;
  const filteredItems3 = filteredItems2.filter(
    (item) =>
      item.State && item.State.toLowerCase().includes(filterText3.toLowerCase())
  );
  const filteredItems4 = filteredItems3.filter(
    (item) =>
      item.FeeRange &&
      item.FeeRange.toLowerCase().includes(filterText4.toLowerCase())
  );
  const filteredItems5 = filteredItems4.filter(
    (item) =>
      item.InstitutionType &&
      item.InstitutionType.toLowerCase().includes(filterText5.toLowerCase())
  );

  const sortedData = filteredItems5.sort(
    marks && marks !== "null"
      ? (a, b) => b.MarksMax - a.MarksMax
      : (a, b) => a.RankMax - b.RankMax
  );

  const subHeaderComponentMemo = React.useMemo(() => {
    const handleClear1 = () => {
      if (filterText1) {
        setResetPaginationToggle1(!resetPaginationToggle1);
        setFilterText1("");
      }
    };
    const handleClear2 = () => {
      if (filterText2) {
        setResetPaginationToggle2(!resetPaginationToggle2);
        setFilterText2("");
      }
    };
    const handleClear3 = () => {
      if (filterText3) {
        setResetPaginationToggle3(!resetPaginationToggle3);
        setFilterText3("");
      }
    };
    const handleClear4 = () => {
      if (filterText4) {
        setResetPaginationToggle4(!resetPaginationToggle4);
        setFilterText4("");
      }
    };
    const handleClear5 = () => {
      if (filterText5) {
        setResetPaginationToggle5(!resetPaginationToggle5);
        setFilterText5("");
      }
    };

    return (
      <React.Fragment>
        <FilterComponent1
          onFilter1={(e) => setFilterText1(e.target.value)}
          onClear1={handleClear1}
          filterText1={filterText1}
        />
        <FilterComponent2
          onFilter2={(e) => setFilterText2(e.target.value)}
          onClear2={handleClear2}
          filterText2={filterText2}
        />
        <FilterComponent3
          onFilter3={(e) => setFilterText3(e.target.value)}
          onClear3={handleClear3}
          filterText3={filterText3}
        />
        <FilterComponent4
          onFilter4={(e) => setFilterText4(e.target.value)}
          onClear4={handleClear4}
          filterText4={filterText4}
        />
        <FilterComponent5
          onFilter5={(e) => setFilterText5(e.target.value)}
          onClear5={handleClear5}
          filterText5={filterText5}
        />
      </React.Fragment>
    );
  }, [
    filterText1,
    filterText2,
    filterText3,
    filterText4,
    filterText5,
    resetPaginationToggle1,
    resetPaginationToggle2,
    resetPaginationToggle3,
    resetPaginationToggle4,
    resetPaginationToggle5,
  ]);
  const actionsMemo = useMemo(
    () => (
      <React.Fragment>
        <ExportPDF onExportPdf={() => downloadPDF(filteredItems5)} />
      </React.Fragment>
    ),
    [filteredItems5]
  );

  const themeStudentData = createTheme();

  themeStudentData.typography.h3 = {
    fontSize: "16px",
    "@media (max-width:600px)": {
      fontSize: "16px",
    },

    fontFamily: ["Poppins", "sans-serif"].join(","),
  };
  themeStudentData.typography.p = {
    fontSize: "16px",
    textAlign: "justify",
    "@media (max-width:600px)": {
      fontSize: "16px",
      textAlign: "justify",
    },
    fontFamily: ["Poppins", "sans-serif"].join(","),
  };

  return (
    <Container maxWidth="xl" sx={{ backgroundImage: `url(${image})` }}>
      <ProgressBar/>
      <Grid container sx={{ flexGrow: 1 }}>
        <ThemeProvider theme={themeStudentData}>
          <Card
            sx={{
              borderTop: "2px solid #1366ce",
              borderLeft: "2px solid #1366ce",
              padding: {
                lg: "0px 20px",
                md: "0px 20px",
                xs: "0px 20px",
              },
              margin: "20px 0px",
            }}
          >
            <Grid container spacing={2} mt="1px" mb={1}>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  Name
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {StudentName}
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  Passing State 12th
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {studentUserData.student.state12th.name}
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  Passing State 10th
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {studentUserData.student.state10th.name}
                </Typography>
              </Grid>

              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  Domicile State
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {studentUserData.student.address.state.name}
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  NEET Category
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {studentUserData.student.neet_category.category}
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  State Category
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {studentUserData.student.state_category.category}
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  Minority
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {minorityValue}
                </Typography>
              </Grid>

              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3">
                  Quota
                </Typography>
              </Grid>
              <Grid
                item
                xs={6}
                sm={3}
                md={3}
                lg={3}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="p" component="p">
                  {quotaValue}
                </Typography>
              </Grid>

              {studentRankStoreStr !== "null" && (
                <React.Fragment>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="h3" component="h3">
                      Rank
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="p" component="p">
                      {studentRankStoreStr}
                    </Typography>
                  </Grid>
                </React.Fragment>
              )}
              {marks !== "null" && (
                <React.Fragment>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="h3" component="h3">
                      Marks
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="p" component="p">
                      {marks}
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="h3" component="h3">
                      Rank Minimum
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="p" component="p">
                      {minRankValue}
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="h3" component="h3">
                      Rank Maximum
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{ paddingTop: "8px !important" }}
                  >
                    <Typography variant="p" component="p">
                      {maxRankValue}
                    </Typography>
                  </Grid>
                </React.Fragment>
              )}
            </Grid>
          </Card>
          <Card
            sx={{
              borderBottom: "2px solid #1366ce",
              borderRight: "2px solid #1366ce",
              padding: {
                lg: "0px 20px",
                md: "0px 20px",
                xs: "0px 20px",
              },
              margin: "20px 0px",
            }}
          >
            <Grid container spacing={2} mt={1} mb={1}>
              <Grid
                item
                xs={12}
                sm={12}
                md={12}
                lg={12}
                sx={{ paddingTop: "8px !important" }}
              >
                <Typography variant="h3" component="h3" mb={1}>
                  Dear {StudentName},
                </Typography>
                <Typography variant="p" component="p" mb={1}>
                  Thank You for taking the first step in right direction towards
                  your MBBS Admission in {new Date().getFullYear()}. You have
                  unlocked the power of most advanced data analytics to get MBBS
                  admission in your dream medical college in India.
                </Typography>
                <Typography variant="p" component="p" mb={1}>
                  MBBS Lighthouse gives you the most comprehensive and
                  integrated MBBS admission possibility in {collegeDataCount}{" "}
                  medical colleges. Before you read the report, it is important
                  to understand the content of report to optimize the results.
                </Typography>
                <Typography variant="p" component="p" mb={1}>
                  The detailed rank based report contains the following details:
                </Typography>
                <List
                  sx={{
                    fontFamily: ["Poppins", "sans-serif"].join(","),
                    fontSize: {
                      lg: "16px",
                      md: "16px",
                      sm: "16px",
                      xs: "16px",
                    },
                    listStyleType: "num",
                    pl: 1,
                    ml: 1,
                    "& .MuiListItem-root": {
                      display: "list-item",
                    },
                  }}
                >
                  <ListItem sx={{ textAlign: "justify" }}>
                    Name of the Medical college
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>State</ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    Institution type: Government, Private, Deemed
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    Year of Inception of college (YOP)
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    MCC or State
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    Seat Type: Government, Management, NRI, Private
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    {new Date().getFullYear() - 1} Cut off rank
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    Tuition Fees per annum
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    Total Fee budget for MBBS course
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    Fee Range for MBBS course
                  </ListItem>
                </List>
                <Typography variant="p" component="p" mb={1}>
                  These details will guide you to the best medical college as
                  per your NEET Score, domicile, category, quota and fee budget.
                  You will be able to decide on your admission strategy on the
                  basis of these details.
                </Typography>
                <Typography variant="p" component="p" mb={1}>
                  Disclaimer: Kindly note that data is derived from{" "}
                  {new Date().getFullYear() - 1} MCC and 32 State admission
                  counselling. There are new medical colleges added in the year{" "}
                  {new Date().getFullYear()} and increase in seats also. Further
                  the fee data is liable to change due to Fee Regulatory
                  Committees in many states.
                </Typography>
                <Typography variant="p" component="p" mb={1}>
                  To optimize your medical admission counselling, you shall take
                  the following steps:
                </Typography>
                <List
                  sx={{
                    fontFamily: ["Poppins", "sans-serif"].join(","),
                    fontSize: {
                      lg: "16px",
                      md: "16px",
                      sm: "16px",
                      xs: "16px",
                    },
                    listStyleType: "num",
                    pl: 1,
                    ml: 1,
                    "& .MuiListItem-root": {
                      display: "list-item",
                    },
                  }}
                >
                  <ListItem sx={{ textAlign: "justify" }}>
                    The Medical colleges are arranged as per descending order of
                    cut off rank in {new Date().getFullYear() - 1}.
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    The counselling type is mentioned to guide you that if you
                    want to take admission in that medical college, then you
                    will have to participate in the respective state
                    counselling.
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    You can use filters to search college list on basis of
                    college state, seat type, institution type and total fee.
                    For example, if you want to see only government colleges,
                    you can use filter of institution type.
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    Please note that this admission possibility college list is
                    NOT a college choice list. There will be new medical
                    colleges added in {new Date().getFullYear()} and you need to
                    factor in those colleges in your predictive analysis and
                    college choice list.
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    While every care has been taken to ensure the correctness
                    and accuracy of data, NEET Navigator and MBBS Lighthouse can
                    not be held responsible for any technical glitch and/or
                    error in data or results. You are advised to maintain due
                    diligence while analyzing and using the results for
                    counselling decisions.
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    In Army college of medical sciences, Delhi, open seats are
                    only for children of Army personnel. Wards of other armed
                    forces/para military forces are not eligible for
                    open category seats.
                  </ListItem>
                  <ListItem sx={{ textAlign: "justify" }}>
                    The material and information contained on this website is
                    for general information purposes only. You should not rely
                    upon the material or information on the website as a basis
                    for making any business, legal or any other decisions.
                    Whilst we endeavour to keep the information up to date and
                    correct. Neet Navigator makes no representation or
                    warranties of any kind, express or implied about the
                    completeness, accuracy, reliability, suitability or
                    availability with respect to the website or the information,
                    product, service or related graphics/ data contained on the
                    website for any purpose. Any reliance you place on such
                    material is therefore strictly at your own risk.
                  </ListItem>
                </List>
              </Grid>
            </Grid>
          </Card>
        </ThemeProvider>
        <Grid item xs={12} md={12} mb={2}>
          <Typography
            variant="h2"
            component="h2"
            sx={{
              textAlign: "center",
              fontSize: "24px",
              fontWeight: 600,
              border: "1px solid #1366ce",
              color: "#fff",
              letterSpacing: "1px",
              borderTopLeftRadius: "15px",
              marginBottom: "0",
              padding: "15px 0px",
              borderTopRightRadius: "15px",
              backgroundColor: "#1366ce",
            }}
          >
            Estimated Medical Colleges
          </Typography>
          <TableContainer component={Paper}>
            <DataTable
              columns={columns}
              data={sortedData}
              customStyles={customStyles}
              pagination
              actions={actionsMemo}
              highlightOnHover
              striped
              columnFilter
              columnSorter
              paginationResetDefaultPage={
                resetPaginationToggle1 ||
                resetPaginationToggle2 ||
                resetPaginationToggle3 ||
                resetPaginationToggle4 ||
                resetPaginationToggle5
              } // optionally, a hook to reset pagination to page 1
              subHeader
              subHeaderComponent={subHeaderComponentMemo}
              persistTableHead
            />
          </TableContainer>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CollegeListInfo;
