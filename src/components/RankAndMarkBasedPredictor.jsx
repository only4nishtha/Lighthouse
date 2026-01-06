import React from 'react'
import { Box, Button, Fade, Grid, Modal, styled, Typography } from "@mui/material";
import { useNavigate } from 'react-router-dom';

const StyledModal = styled(Modal)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { lg: "500px", md: "500px", sm: "300px", xs: "300px" },
  height: { lg: "170px", md: "170px", sm: "150px", xs: "150px" },
  overflow: "auto",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  borderRadius: 5,
  p: 1.5,
 
  overflowY: "scroll",
  "&::-webkit-scrollbar": {
    width: "0em"
  },
  "&::-webkit-scrollbar-track": {
    background: "transparent"
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: "1em"
  }
};

const RankAndMarkBasedPredictor = ({ tcModalOpen, setTcModalOpen,collegeCounts }) => {
  const navigate = useNavigate();

  const handleTcModalClose = () => setTcModalOpen(false);
  const studentRank = () => {
    navigate("/student-rank", { state: collegeCounts });
  }
  const studentMarks = () => {
    navigate("/student-marks", { state: collegeCounts });
  };

  return (
    <>
      {
        <StyledModal
          open={tcModalOpen}
          onClose={() => {}}
          closeAfterTransition={false}
        >
          <Fade in={tcModalOpen}>
            <Box sx={style}>
              <Grid item xs={12} md={12} textAlign="center">
                <Typography
                  variant="h3"
                  component="h2"
                  m="15px 0px 0px 15px"
                  sx={{
                    fontSize: {
                      lg: "22px",
                      md: "22px",
                      sm: "17px",
                      xs: "17px",
                    },
                    color: "#1e439b",
                    lineHeight: 1.5,
                    display: "inline-block",
                    borderBottom: "3px solid #ff5501",
                  }}
                >
                  Choose Your Predictor
                </Typography>
              </Grid>
              <Grid
                item
                mt={4}
                xs={12}
                md={12}
                textAlign="center"
                display="flex"
                justifyContent="space-around"
              >
                {/*<Button
                  variant="contained"
                  onClick={(handleTcModalClose, studentRank)}
                  sx={{
                    fontSize: {
                      lg: "16px",
                      md: "16px",
                      sm: "9px",
                      xs: "9px",
                    },
                  }}
                >
                  Rank Based Predictor
                </Button>*/}
                <Button
                  variant="contained"
                  onClick={(handleTcModalClose, studentMarks)}
                  sx={{
                    fontSize: {
                      lg: "16px",
                      md: "16px",
                      sm: "9px",
                      xs: "9px",
                    },
                  }}
                >
                  MArks Based PRedictor
                </Button>
              </Grid>
            </Box>
          </Fade>
        </StyledModal>
      }
    </>
  );
};

export default RankAndMarkBasedPredictor