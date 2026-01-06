import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Container,
  Grid,
  Typography,
  Alert,
  Box,
} from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Failure = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [failureData, setFailureData] = useState(null);

  useEffect(() => {
    let data = {};

    // ⭐⭐⭐ The Most Robust Guard for location.state ⭐⭐⭐
    // Ensure location.state is always an object, even if null/undefined
    // This prevents "Cannot read properties of null (reading 'error')" type errors.
    const state = location.state || {}; 

    // Determine the source and extract relevant error details safely
    if (Object.keys(state).length > 0) {
      // Prioritize Razorpay details if available in the state
      if (state.error !== undefined || state.paymentSuccess === false) { // Assuming paymentSuccess=false indicates Razorpay failure
        
        // Safely extract error details, including checking for error.response
        // Note: The 'error' passed from CheckoutFormRank.js is expected to be a string message.
        // If it was an actual error object (like from Axios), this part would be different.
        const passedError = state.error; // This should be the errorMessage string from CheckoutFormRank
        const passedStatus = state.status; // This should be the errorStatus (number or undefined) from CheckoutFormRank

        data = {
          source: 'razorpay',
          // Use the passed error message directly, or a generic fallback
          error: passedError || 'Payment failed during Razorpay transaction.',
          razorpay_order_id: state.razorpay_order_id,
          razorpay_payment_id: state.razorpay_payment_id,
          amount: state.amount,
          timestamp: new Date().toLocaleString(),
          failure_reason: state.failure_reason || passedError || 'Payment was not completed successfully',
          status: passedStatus, // Keep the status as passed (undefined or number)
        };
      } else {
        // Fallback: Check URL parameters for CCAvenue or general fallbacks if state exists but not a Razorpay error
        const params = Object.fromEntries(
          new URLSearchParams(window.location.search)
        );

        if (Object.keys(params).length > 0) {
          data = {
            source: 'ccavenue', // Or another URL-based payment gateway
            order_status: params.order_status,
            order_id: params.order_id,
            tracking_id: params.tracking_id,
            payment_mode: params.payment_mode,
            failure_message: params.failure_message,
            bank_ref_no: params.bank_ref_no,
            card_name: params.card_name,
            status_code: params.status_code,
            status_message: params.status_message,
            currency: params.currency,
            billing_name: params.billing_name,
            billing_tel: params.billing_tel,
            billing_email: params.billing_email,
            merchant_param1: params.merchant_param1,
            merchant_param2: params.merchant_param2,
            merchant_param3: params.merchant_param3,
            merchant_param4: params.merchant_param4,
            merchant_param5: params.merchant_param5,
            trans_date: params.trans_date,
            mer_amount: params.mer_amount,
            timestamp: params.trans_date || new Date().toLocaleString()
          };
        } else {
            // State was present but no specific error details were found for Razorpay, and no URL params
            data = {
                source: 'unknown-state-present',
                error: 'Payment failed - some state was passed, but no specific error details were found.',
                timestamp: new Date().toLocaleString()
            };
        }
      }
    } else {
      // Absolute fallback: No location.state and no URL params
      data = {
        source: 'unknown-no-state-no-params',
        error: 'Payment failed - no transaction details available. This might be a direct navigation or refresh.',
        timestamp: new Date().toLocaleString()
      };
    }

    setFailureData(data);
  }, [location]); // Dependency on location object

  const handleRetryPayment = () => {
    // Navigate back to the previous page or payment page
    navigate(-1);
  };

  const handleGoHome = () => {
    navigate("/");
  };

  const handleContactSupport = () => {
    window.open("tel:+919910375900", "_self");
  };

  if (!failureData) {
    return (
      <Container maxWidth="xl">
        <Grid container justifyContent="center" sx={{ mt: 5 }}>
          <Typography variant="h6">Loading...</Typography>
        </Grid>
      </Container>
    );
  }

  // Determine the primary error message and status to display for the user
  let displayErrorMessage;
  let displayStatus = '';

  if (failureData.source === 'razorpay') {
      displayErrorMessage = failureData.error; // Already a safe string from above logic
      if (failureData.status !== undefined && failureData.status !== null) {
          displayStatus = ` (Status Code: ${failureData.status})`;
      }
  } else if (failureData.source === 'ccavenue') {
      displayErrorMessage = failureData.failure_message || failureData.status_message || "Transaction could not be completed";
      if (failureData.status_code !== undefined && failureData.status_code !== null) {
          displayStatus = ` (Status Code: ${failureData.status_code})`;
      }
  } else { // 'unknown-state-present' or 'unknown-no-state-no-params'
      displayErrorMessage = failureData.error;
  }

  return (
    <Container maxWidth="xl">
      <Grid
        container
        display="flex"
        justifyContent="center"
        textAlign="center"
        spacing={3}
        sx={{
          width: "calc(100% + 48px)",
          marginTop: "0px",
          paddingBottom: "30px",
          flexGrow: 1,
          backgroundColor: "#F2F2F2",
          minHeight: "100vh",
          alignItems: "center",
        }}
      >
        <Card
          sx={{
            margin: "35px 15px 15px 15px",
            padding: "30px",
            width: {
              lg: "500px",
              md: "450px",
              sm: "400px",
              xs: "350px",
            },
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <CancelIcon sx={{ fontSize: "75px", color: "#ea1212", mb: 2 }} />

          <Typography
            variant="h3"
            component="h2"
            textAlign="center"
            mb={2}
            sx={{
              fontSize: {
                lg: "28px",
                md: "26px",
                sm: "24px",
                xs: "22px",
              },
              fontWeight: 600,
              color: "#ea1212",
            }}
          >
            Payment Failed!
          </Typography>

          <Alert severity="error" sx={{ mb: 3, textAlign: "left" }}>
            <Typography variant="body2">
              {displayErrorMessage}
              {displayStatus}
            </Typography>
          </Alert>

          <hr style={{ margin: "20px 0", color: "#D3D3D3" }} />

          <Box sx={{ textAlign: "left", mb: 3 }}>
            {/* Razorpay Failure Details */}
            {failureData.source === 'razorpay' && (
              <>
                {failureData.razorpay_order_id && (
                  <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={6}>
                      <Typography variant="body2" fontWeight="600">
                        Order ID:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                        {failureData.razorpay_order_id}
                      </Typography>
                    </Grid>
                  </Grid>
                )}

                {failureData.razorpay_payment_id && (
                  <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={6}>
                      <Typography variant="body2" fontWeight="600">
                        Payment ID:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                        {failureData.razorpay_payment_id}
                      </Typography>
                    </Grid>
                  </Grid>
                )}

                {failureData.amount !== undefined && failureData.amount !== null && (
                  <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={6}>
                      <Typography variant="body2" fontWeight="600">
                        Amount:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        ₹{failureData.amount}
                      </Typography>
                    </Grid>
                  </Grid>
                )}
              </>
            )}

            {/* CCAvenue Failure Details (Fallback) */}
            {failureData.source === 'ccavenue' && (
              <>
                <Grid container spacing={1} sx={{ mb: 1 }}>
                  <Grid item xs={6}>
                    <Typography variant="body2" fontWeight="600">
                      Order ID:
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      {failureData.order_id}
                    </Typography>
                  </Grid>
                </Grid>

                <Grid container spacing={1} sx={{ mb: 1 }}>
                  <Grid item xs={6}>
                    <Typography variant="body2" fontWeight="600">
                      Status:
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      {failureData.order_status}
                    </Typography>
                  </Grid>
                </Grid>

                {failureData.tracking_id && (
                  <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={6}>
                      <Typography variant="body2" fontWeight="600">
                        Tracking ID:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        {failureData.tracking_id}
                      </Typography>
                    </Grid>
                  </Grid>
                )}

                {failureData.mer_amount && (
                  <Grid container spacing={1} sx={{ mb: 1 }}>
                    <Grid item xs={6}>
                      <Typography variant="body2" fontWeight="600">
                        Amount:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2">
                        ₹{failureData.mer_amount}
                      </Typography>
                    </Grid>
                  </Grid>
                )}
              </>
            )}

            <Grid container spacing={1}>
              <Grid item xs={6}>
                <Typography variant="body2" fontWeight="600">
                  Time:
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2">
                  {failureData.timestamp}
                </Typography>
              </Grid>
            </Grid>
          </Box>

          {/* Action Buttons */}
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={4}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={handleRetryPayment}
                sx={{
                  fontSize: { xs: "14px", sm: "16px" },
                  py: 1.5,
                }}
              >
                Retry Payment
              </Button>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Button
                variant="outlined"
                color="primary"
                fullWidth
                onClick={handleGoHome}
                sx={{
                  fontSize: { xs: "14px", sm: "16px" },
                  py: 1.5,
                }}
              >
                Go Home
              </Button>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Button
                variant="outlined"
                color="error"
                fullWidth
                onClick={handleContactSupport}
                startIcon={<ErrorOutlineIcon />}
                sx={{
                  fontSize: { xs: "14px", sm: "16px" },
                  py: 1.5,
                }}
              >
                Support
              </Button>
            </Grid>
          </Grid>

          {/* Help Text */}
          <Alert severity="info" sx={{ mt: 3, textAlign: "left" }}>
            <Typography variant="body2">
              <strong>Need Help?</strong><br />
              If you continue to face issues, please contact our support team at{" "}
              <strong>+91 99103 75900</strong> with your order details.
            </Typography>
          </Alert>
        </Card>
      </Grid>
    </Container>
  );
};

export default Failure;