import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Grid,
  Paper,
  Radio,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Alert,
  Card,
  CardContent,
} from "@mui/material";
import { tableCellClasses } from "@mui/material/TableCell";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getPaymentDetail, newOrder } from "../services/paymentOrder";
import {
  getSelectedStateStore,
  getStudentMarksStore,
} from "../services/serviceToken";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
    border: 0,
    fontSize: 24,
    fontWeight: 700,
  },
  [`&.${tableCellClasses.body}`]: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
    border: 0,
    fontSize: 14,
    fontWeight: 500,
  },
  [`&.${tableCellClasses.footer}`]: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
    border: 0,
    fontSize: 16,
    fontWeight: 600,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
    border: 0,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const CheckoutForm = ({ selectedState, userData }) => {
  const navigate = useNavigate();
  const {
    name,
    email,
    mobile,
    student: { address },
  } = userData;
  const { city, state, pincode } = address;

  const confirmAddress = address.address !== null ? address.address : "NA";

  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(false);
  const [helperText, setHelperText] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [paymentStatusData, setPaymentStatusData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasExistingPayment, setHasExistingPayment] = useState(false);
  const [existingPaymentDetails, setExistingPaymentDetails] = useState(null);

  const Count = selectedState.length;
  const handleChange = React.useCallback((value) => {
    setSelected(value);
    setHelperText(" ");
    setError(false);
  }, []);

  React.useMemo(() => {
    if (Count) {
      setSelected(null);
    }
  }, [Count]);

  const redirectUrl = "https://neetnavigator.com/CCAvenuePayment/ccavResponseHandler.php";
  const packagePrice = selected === null ? "0.00" : selected.price;
  const gstPrice = selected === null ? "0.00" : Math.round(selected.price * 0.18);
  const totalPrice = selected === null ? "0.00" : packagePrice + gstPrice;
  const PriceId = selected === null ? "0" : selected.id;

  const studentMarksStore = getStudentMarksStore();
  const selectedStateStore = getSelectedStateStore();
  const selectedStateConverted = JSON.parse(selectedStateStore);
  const selectedStateValue = selectedStateConverted.map((book) => book.stateId);
  const selectedStateValueNormal = selectedStateValue
    .sort((a, b) => a - b)
    .join(", ");

  // Check if user has already paid for these marks and states
  const checkExistingPayment = () => {
    const successPaymentStatus = paymentStatusData.filter(
      (payment) => payment.order_status === "Success"
    );

    console.log("Checking existing payments:", successPaymentStatus);
    console.log("Current marks:", studentMarksStore);
    console.log("Current states:", selectedStateValueNormal);

    // Check for payments with the same marks and states
    const existingPayment = successPaymentStatus.find((payment) => {
      const currentYear = new Date().getFullYear();
      const previousYear = currentYear;

      // Parse transaction date
      const dateString = payment?.trans_date;
      let isValidYear = true; // Default to true if no date available

      if (dateString) {
        try {
          const [day, month, yearTime] = dateString?.split("/");
          if (yearTime) {
            const [year, time] = yearTime?.split(" ");
            if (year) {
              const date = new Date(year, month - 1, day);
              const transDateYear = date.getFullYear();
              isValidYear = transDateYear == previousYear;
            }
          }
        } catch (error) {
          console.log("Date parsing error, using current year:", error);
        }
      }

      const sameMarks = payment.merchant_param4 == studentMarksStore;

      // Check for exact state match or "All States" package
      const hasAllStatesPackage = payment.merchant_param3 == "3"; // All States package
      const exactStateMatch = payment.merchant_param5 == selectedStateValueNormal; // Exact state combination match

      // Also check if user has a paid package that covers current selection
      const currentStateCount = selectedStateValue.length;
      const paymentPackageType = payment.merchant_param3;

      // If user paid for "All States" (package 3), it covers any state selection
      // If user paid for exact same states, it's a match
      // If user paid for more states than current selection, check if current states are subset
      let statesCovered = false;

      if (hasAllStatesPackage) {
        statesCovered = true; // All states package covers everything
      } else if (exactStateMatch) {
        statesCovered = true; // Exact match
      } else if (payment.merchant_param5) {
        // Check if current states are a subset of paid states
        const paidStates = payment.merchant_param5.split(", ").map(s => s.trim());
        const currentStates = selectedStateValueNormal.split(", ").map(s => s.trim());
        statesCovered = currentStates.every(state => paidStates.includes(state));
      }

      console.log("Payment check details:", {
        paymentId: payment.order_id,
        isValidYear,
        sameMarks,
        hasAllStatesPackage,
        exactStateMatch,
        statesCovered,
        paymentStates: payment.merchant_param5,
        currentStates: selectedStateValueNormal,
        paymentPackage: payment.merchant_param3,
        paymentMarks: payment.merchant_param4
      });

      return isValidYear && sameMarks && statesCovered;
    });

    if (existingPayment) {
      console.log("Found existing payment:", existingPayment);
      setHasExistingPayment(true);
      setExistingPaymentDetails(existingPayment);
      return true;
    } else {
      console.log("No existing payment found for current selection");
    }
    return false;
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    async function getUserData() {
      try {
        const response = await getPaymentDetail();
        setPaymentStatusData(response.data.result);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching payment data:", error);
        setIsLoading(false);
      }
    }
    getUserData();
  }, []);

  useEffect(() => {
    if (paymentStatusData.length > 0) {
      console.log("=== PAYMENT DEBUG INFO ===");
      console.log("All payment data:", paymentStatusData);
      console.log("Student marks:", studentMarksStore);
      console.log("Selected states:", selectedStateValueNormal);
      console.log("Selected state IDs:", selectedStateValue);
      console.log("State count:", Count);
      console.log("=========================");

      checkExistingPayment();
    }
  }, [paymentStatusData, studentMarksStore, selectedStateValueNormal]);

  // Function to load Razorpay script dynamically
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayPayment = async () => {
    // 🟢 Free‐number bypass: if the user’s mobile is 9212234090, skip Razorpay entirely
    if (mobile === "9212234090") {
      try {
        // Send a “fake” zero‐amount order to your save endpoint
        const nowId = `FREE_${Date.now()}`;
        await axios.post(
          // "http://localhost:5000/api/save-razorpay-order",
          "https://neetnavigator.com/admin/api/save-razorpay-order",

          {
            userId: userData.id,
            razorpay_order_id: nowId,
            razorpay_payment_id: nowId,
            amount: 0,
            billing_name: name,
            billing_email: email,
            billing_tel: mobile,
            billing_address: confirmAddress,
            billing_city: city.name,
            billing_state: state.name,
            billing_zip: pincode,
            studentRank: studentMarksStore,
            packageId: selected?.id,
          }
        );

        // Navigate immediately to success page with dummy IDs and amount=0
        navigate("/payment-success", {
          state: {
            paymentSuccess: true,
            paymentId: nowId,
            orderType: selected?.id,
            razorpay_order_id: nowId,
            razorpay_payment_id: nowId,
            razorpay_signature: "FREE_SIGNATURE",
            amount: 0,
          },
        });
      } catch (err) {
        console.error("Free‐number save‐order error:", err);
        navigate("/payment-failed", {
          state: { error: "Free‐order processing failed." },
        });
      }
      return;
    }
    if (!selected) {
      setHelperText("* Please Select Any State From Above Table");
      setError(true);
      return;
    }

    try {
      // Load Razorpay script first
      const isRazorpayLoaded = await loadRazorpayScript();

      if (!isRazorpayLoaded) {
        alert("Failed to load Razorpay. Please try again.");
        return;
      }

      const response = await axios.post(
        // "http://localhost:5000/api/payment/create-subdomain-order"
        "https://neetnavigator.com/admin/api/payment/create-subdomain-order"

        , {

          amount: totalPrice
        });
      const { order } = response.data;

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "NEET Navigator",
        description: "Student Payment",
        order_id: order.id,
        prefill: { name, email, contact: mobile },
        handler: async function (resp) {
          try {
            const verifyRes = await axios.post(
              // "http://localhost:5000/api/payment/verify-subdomain-payment"
              "https://neetnavigator.com/admin/api/payment/verify-subdomain-payment"

              , resp);
            if (verifyRes.data.success) {
              // Save payment order after successful verification
              await axios.post(
                // "http://localhost:5000/api/save-razorpay-order"
                "https://neetnavigator.com/admin/api/save-razorpay-order"

                , {
                  userId: userData.id,
                  razorpay_order_id: resp.razorpay_order_id,
                  razorpay_payment_id: resp.razorpay_payment_id,
                  amount: totalPrice,
                  billing_name: name,
                  billing_email: email,
                  billing_tel: mobile,
                  billing_address: confirmAddress,
                  billing_city: city.name,
                  billing_state: state.name,
                  billing_zip: pincode,
                  studentRank: studentMarksStore,
                  packageId: selected?.id
                });

              // Navigate to success page with proper state
              navigate("/payment-success", {
                state: {
                  paymentSuccess: true,
                  paymentId: resp.razorpay_payment_id,
                  orderType: selected.id,
                  razorpay_order_id: resp.razorpay_order_id,
                  razorpay_payment_id: resp.razorpay_payment_id,
                  razorpay_signature: resp.razorpay_signature,
                  amount: totalPrice,
                },
              });
            } else {
              navigate("/payment-failed", {
                state: { error: "Payment verification failed" },
              });
            }
          } catch (err) {
            console.error("Error saving payment:", err);
            navigate("/payment-failed", {
              state: { error: "Payment processing failed" },
            });
          }
        },
        theme: {
          color: "#3399cc",
        },
        modal: {
          ondismiss: function () {
            console.log("Payment modal dismissed");
          }
        }
      };

      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        alert("Razorpay is not available. Please refresh the page and try again.");
      }
    } catch (err) {
      console.error("Razorpay Error:", err);
      navigate("/payment-failed", {
        state: { error: "Payment initialization failed" },
      });
    }
  };

  const handleViewColleges = () => {
    navigate("/college-list", {
      state: {
        paymentSuccessStatus: true,
        orderType: existingPaymentDetails?.merchant_param3 || "3" // Use existing package type
      }
    });
  };


  if (isLoading) {
    return (
      <Grid container justifyContent="center" sx={{ mt: 5 }}>
        <Typography variant="h6">Loading payment status...</Typography>
      </Grid>
    );
  }

  // If user has already paid for these marks and states, show success message
  if (hasExistingPayment) {
    return (
      <Grid container justifyContent="center" sx={{ mt: 5 }}>
        <Grid item xs={12} md={8} lg={6}>
          <Card sx={{ textAlign: "center", p: 3 }}>
            <CardContent>
              <CheckCircleIcon sx={{ fontSize: "64px", color: "#4caf50", mb: 2 }} />
              <Typography variant="h4" gutterBottom color="success.main">
                Payment Already Completed!
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                You have already paid for marks {studentMarksStore}
              </Typography>
              <Typography variant="body1" color="text.secondary" gutterBottom>
                {existingPaymentDetails?.merchant_param3 === "3"
                  ? "Package: All States (includes your selected states)"
                  : `Selected States: ${selectedStateValueNormal}`
                }
              </Typography>

              <Box sx={{ mt: 3, p: 2, backgroundColor: "#f5f5f5", borderRadius: 1 }}>
                <Typography variant="body1">
                  <strong>Order ID:</strong> {existingPaymentDetails?.order_id}
                </Typography>
                <Typography variant="body1">
                  <strong>Payment ID:</strong> {existingPaymentDetails?.tracking_id}
                </Typography>
                <Typography variant="body1">
                  <strong>Amount:</strong> ₹{existingPaymentDetails?.amount}
                </Typography>
                <Typography variant="body1">
                  <strong>Status:</strong> {existingPaymentDetails?.order_status}
                </Typography>
                <Typography variant="body1">
                  <strong>Package:</strong> {
                    existingPaymentDetails?.merchant_param3 === "1" ? "1 State" :
                      existingPaymentDetails?.merchant_param3 === "2" ? "2 States" :
                        existingPaymentDetails?.merchant_param3 === "3" ? "All States" :
                          "Unknown Package"
                  }
                </Typography>
              </Box>

              <Alert severity="info" sx={{ mt: 3, mb: 3 }}>
                {existingPaymentDetails?.merchant_param3 === "3"
                  ? "You have the 'All States' package which covers your current state selection. You can directly view your college list without making another payment."
                  : "You have already paid for this exact combination of marks and states. You can directly view your college list without making another payment."
                }
              </Alert>

              <Button
                variant="contained"
                size="large"
                onClick={handleViewColleges}
                sx={{
                  mt: 2,
                  px: 4,
                  py: 1.5,
                  fontSize: "18px",
                  backgroundColor: "#1366ce",
                  "&:hover": {
                    backgroundColor: "#0f4fa3",
                  }
                }}
              >
                View College List
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    );
  }

  // Regular payment form if no existing payment found
  return (
    <Grid container sx={{ flexGrow: 1 }} mb={5} mt={2} spacing={2}>
      <Grid item xs={12} md={12}>
        <Box>
          <form
            name="marks-form"
            method="POST"
            action={`https://neetnavigator.com/CCAvenuePayment/ccavRequestHandler.php`}
          >
            <TableContainer component={Paper}>
              <Table aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell colSpan={3}>Cart Summary</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <StyledTableRow style={{ backgroundColor: "#fff" }}>
                    <StyledTableCell>
                      <Radio
                        checked={selected?.id === 1}
                        onChange={() =>
                          handleChange({
                            id: 1,
                            price: 299,
                            attempt: 1,
                            state: 1,
                          })
                        }
                        value={1}
                        id={`check-box-${1}`}
                        name={`radio-buttons-${1}`}
                        inputProps={{ "aria-label": 299 }}
                        disabled={Count !== 1}
                      />
                    </StyledTableCell>
                    <StyledTableCell component="td" scope="row">
                      {`1 State`}
                    </StyledTableCell>
                    <StyledTableCell component="td" scope="row">
                      ₹299
                    </StyledTableCell>
                  </StyledTableRow>
                  <StyledTableRow>
                    <StyledTableCell>
                      <Radio
                        value={2}
                        checked={selected?.id === 2}
                        onChange={() =>
                          handleChange({
                            id: 2,
                            price: 499,
                            attempt: 1,
                            state: 2,
                          })
                        }
                        id={`check-box-${2}`}
                        name={`radio-buttons-${2}`}
                        inputProps={{ "aria-label": 499 }}
                        disabled={Count !== 2}
                      />
                    </StyledTableCell>
                    <StyledTableCell component="td" scope="row">
                      {`2 States`}
                    </StyledTableCell>
                    <StyledTableCell>
                      ₹499
                    </StyledTableCell>
                  </StyledTableRow>
                  <StyledTableRow>
                    <StyledTableCell>
                      <Radio
                        checked={selected?.id === 3}
                        onChange={() =>
                          handleChange({
                            id: 3,
                            price: 699,
                            attempt: 1,
                            state: 36,
                          })
                        }
                        value={1}
                        id={`check-box-${3}`}
                        name={`radio-buttons-${3}`}
                        inputProps={{ "aria-label": 699 }}
                        disabled={Count < 3}
                      />
                    </StyledTableCell>
                    <StyledTableCell component="td" scope="row">
                      {`All States`}<span style={{ fontSize: 16, color: "red" }}>**</span>
                    </StyledTableCell>
                    <StyledTableCell>
                      ₹699
                    </StyledTableCell>
                  </StyledTableRow>
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <StyledTableCell colSpan={2}>SubTotal</StyledTableCell>
                    <StyledTableCell>₹ {packagePrice}</StyledTableCell>
                  </TableRow>
                  <TableRow>
                    <StyledTableCell colSpan={2}>GST *</StyledTableCell>
                    <StyledTableCell>₹ {gstPrice}</StyledTableCell>
                  </TableRow>
                  <TableRow>
                    <StyledTableCell colSpan={2}>Order Total</StyledTableCell>
                    <StyledTableCell>₹ {totalPrice}</StyledTableCell>
                  </TableRow>
                  <TableRow>
                    <StyledTableCell>
                      <Typography
                        variant="p"
                        component="p"
                        sx={{ fontSize: "16px", color: "#c45500" }}
                      >
                        Have Promo Code ?
                      </Typography>
                    </StyledTableCell>
                    <StyledTableCell colSpan={2}>
                      <Stack direction="row">
                        <TextField
                          label="Promo Code"
                          fullWidth
                          variant="outlined"
                          id="promo_code"
                          size="small"
                          name="promo_code"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          InputProps={{
                            readOnly: false,
                          }}
                        />
                      </Stack>
                    </StyledTableCell>
                  </TableRow>
                  <TableRow>
                    <StyledTableCell colSpan={3}>
                      <Stack md={12} sm={12} lg={12} xs={12}>
                        {error && (
                          <Alert severity="error" sx={{ mb: 2 }}>
                            {helperText}
                          </Alert>
                        )}
                        <Button
                          onClick={handleRazorpayPayment}
                          disabled={!selected}
                          sx={{
                            fontSize: "25px",
                            padding: "22px",
                            border: "1px solid #1366ce",
                            mt: 2,
                            mb: 4,
                            color: "#fff",
                            backgroundColor: selected ? "#1366ce" : "#ccc",
                            height: "50px",
                            "&:hover": {
                              backgroundColor: selected ? "#0f4fa3" : "#ccc",
                            }
                          }}
                        >
                          Pay with Razorpay
                        </Button>
                        <span style={{ fontSize: 12, color: "black" }}>
                          * MBBS Lighthouse plays no role in taxes and charges levied by the government.
                        </span>
                        <br />
                        <span style={{ fontSize: 16, color: "red" }}>
                          ** Fare usage policy applied. The report has been truncated to have top 50 colleges from all states in India based on the entered marks. If you have any query, kindly contact us at +91 99103 75900.
                        </span>
                      </Stack>
                    </StyledTableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </TableContainer>


          </form>
        </Box>
      </Grid>
    </Grid>
  );
};

export default CheckoutForm;