import React from "react";
import { Stack, Typography } from "@mui/material";
import Faq from "react-faq-component";

const data = {
  // title: "FAQ (How it works)",
  rows: [
    {
      title: "How does the marks-based predictor work?",
      content:
        "Our predictor uses historical data and NEET UG 2024 score trends to estimate possible outcomes. It is meant to serve as a *guidance tool*, not a guarantee.",
    },
    {
      title: "Why are 2025 scores different from 2024?",
      content:
        "NEET UG 2025 is reported to have a *higher difficulty level, resulting in an overall **downward shift in scores*. Therefore, comparisons with 2024 should be made cautiously.",
    },
    {
      title:
        "Can I still use the marks based predictor if I gave NEET 2025?",
      content:
        "Yes, but we advise applying your *own judgment* while aligning your 2025 score with the 2024-based predictor results.",
    },
    {
      title:
        "Will you update the marks based predictor for NEET 2025 scores after results?",
      content:
        "No, since the counselling happens on the All India Rank and scores in the marks based predictor are corresponding 2024 scores, therefore the marks based predictor shall lose relevance after NEET UG Results are available.",
    },
    {
      title:
        "Is MBBS Lighthouse responsible for my college selection?",
      content:
        "While we aim to provide useful insights, *final decisions should always be based on official counselling data* and personalized guidance. MBBS Lighthouse holds *no liability* for admission-related outcomes based on predictions.",
    },

  ],
};


const styles = {
  titleTextColor: "#000",
  rowTitleColor: "#052F5F",
  rowTitleTextSize: "18px",
  rowContentTextSize: "14px",
  rowContentColor: "#1e439b",
  arrowColor: "#052F5F",
  rowContentPaddingTop: "10px",
  rowContentPaddingBottom: "10px",
};

const config = {
  animate: true,
  arrowIcon: "V",
  openOnload: 0,
  expandIcon: "+",
  collapseIcon: "-",
};

const FaqAnswer = () => {
  return (
      <Stack sx={{ fontFamily: ["Poppins", "sans-serif"].join(",") }}>
        <Faq data={data} styles={styles} config={config} />
      </Stack>
  );
}
export default FaqAnswer;
