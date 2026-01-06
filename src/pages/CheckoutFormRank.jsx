import React, { useState, useEffect, useCallback } from "react";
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
import { getStudentRankStore, setStudentFindRankStore, setStudentRankStore } from "../services/serviceToken";
import { getPaymentDetail } from "../services/paymentOrder";
import axios from "axios";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Styled components remain the same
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

const CheckoutFormRank = ({ rank, findRank, userData }) => {
  const navigate = useNavigate();

  // Defensive destructuring to avoid crashes
  const name = userData?.name || "N/A";
  const email = userData?.email || "N/A";
  const mobile = userData?.mobile || "N/A";
  const studentAddress = userData?.student?.address || {};
  const city = studentAddress?.city?.name || "N/A";
  const state = studentAddress?.state?.name || "N/A";
  const pincode = studentAddress?.pincode || "N/A";

  const confirmAddress = studentAddress.address || "NA";

  // --- n8n webhook URLs here: Only change these in one place ---
  const webhookUrls = {
    neetprep: "https://n8n.indraq.info/webhook/9c510e7e-b8f2-4287-a47c-320d220625c1", // Replace with your n8n webhook URL for neetprep
    dr_aryan: "https://n8n.indraq.info/webhook/59504c1f-ead8-4e9d-9a90-25e6e9a2add0", // Replace with your n8n webhook URL for dr_aryan
  };

  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(false);
  const [helperText, setHelperText] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [paymentStatusData, setPaymentStatusData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasExistingPayment, setHasExistingPayment] = useState(false);
  const [existingPaymentDetails, setExistingPaymentDetails] = useState(null);

  // Handle radio button selection
  const handleChange = useCallback((value) => {
    setSelected(value);
    setHelperText("");
    setError(false);
    setIsCouponApplied(false);
    setDiscountPercent(0);
    setPromoCode("");
  }, []);

  // Store updates on rank/findRank changes
  useEffect(() => {
    setStudentRankStore(rank);
    setStudentFindRankStore(JSON.stringify(findRank));
  }, [rank, findRank]);

  const studentRankStore = getStudentRankStore();

  // Coupon apply handler supporting two codes
  const handleApplyCoupon = () => {
    const code = promoCode.trim().toLowerCase();
    if (code === "neetprep" || code === "dr_aryan") {
      setDiscountPercent(10);
      setIsCouponApplied(true);
      setError(false);
      setHelperText(`Coupon '${promoCode.trim()}' applied successfully! (10% discount)`);
    } else {
      setError(true);
      setHelperText("Invalid promo code.");
      setIsCouponApplied(false);
      setDiscountPercent(0);
    }
  };

  // Price calculations
  const originalPrice = selected ? selected.price : 0;
  const discountedPrice = isCouponApplied ? originalPrice * (1 - discountPercent / 100) : originalPrice;
  const gstPrice = selected ? Math.round(discountedPrice * 0.18) : 0;
  const totalPrice = Math.round(discountedPrice + gstPrice);

  // Check existing payment logic
  const checkExistingPayment = useCallback(() => {
    if (!paymentStatusData || paymentStatusData.length === 0) return false;

    const successPaymentStatus = paymentStatusData.filter(
      (payment) => payment.order_status === "Success"
    );

    const existingPayment = successPaymentStatus.find((payment) => {
      return (
        payment.merchant_param4 === String(studentRankStore) &&
        payment.merchant_param3 === "999"
      );
    });

    if (existingPayment) {
      setHasExistingPayment(true);
      setExistingPaymentDetails(existingPayment);
      return true;
    }
    setHasExistingPayment(false);
    setExistingPaymentDetails(null);
    return false;
  }, [paymentStatusData, studentRankStore]);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function getUserPaymentData() {
      try {
        const response = await getPaymentDetail();
        setPaymentStatusData(response.data.result);
      } catch (error) {
        console.error("Error fetching payment data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    getUserPaymentData();
  }, []);

  useEffect(() => {
    if (!isLoading && paymentStatusData.length > 0) {
      checkExistingPayment();
    }
  }, [isLoading, paymentStatusData, checkExistingPayment]);

  const handleRazorpayPayment = async () => {
    // Free mobile user bypass Razorpay flow
    if (mobile === "9212234090") {
      try {
        await axios.post(
          "http://localhost:5000/api/save-razorpay-order",
          // "https://neetnavigator.com/admin/api/save-razorpay-order",
          {
            userId: userData.id,
            razorpay_order_id: `FREE_${Date.now()}`,
            razorpay_payment_id: `FREE_${Date.now()}`,
            amount: 0,
            billing_name: name,
            billing_email: email,
            billing_tel: mobile,
            billing_address: confirmAddress,
            billing_city: city,
            billing_state: state,
            billing_zip: pincode,
            studentRank: studentRankStore,
            packageId: selected?.id,
          }
        );

        // Determine webhook URL for promo code (if any)
        const promoCodeLower = promoCode.trim().toLowerCase();
        const webhookUrlToUse = webhookUrls[promoCodeLower] || null;

        // Call webhook but don't block payment success on failure
        if (webhookUrlToUse) {
          try {
            await axios.post(webhookUrlToUse, {
              student_name: name,
              transaction_datetime: new Date().toLocaleString(),
              order_id: `FREE_${Date.now()}`,
              promo_code_used: promoCodeLower,
            });
          } catch (webhookErr) {
            console.warn("Webhook post failed for free payment:", webhookErr);
          }
        }

        navigate("/payment-success", {
          state: {
            paymentSuccess: true,
            paymentId: `FREE_${Date.now()}`,
            orderType: selected?.id,
            razorpay_order_id: `FREE_${Date.now()}`,
            razorpay_payment_id: `FREE_${Date.now()}`,
            razorpay_signature: "FREE_SIGNATURE",
            amount: 0,
          },
        });
      } catch (err) {
        console.error("Free payment save-order or webhook error:", err);
        navigate("/payment-failed", {
          state: { error: "Free-order processing failed." },
        });
      }
      return;
    }

    // Validate selection
    if (!selected) {
      setError(true);
      setHelperText("* Please Select Cart Option");
      return;
    }

    try {
      // Create Razorpay order on server (order_id received here)
      const { data } = await axios.post(
        "http://localhost:5000/api/payment/create-subdomain-order",
        // "https://neetnavigator.com/admin/api/payment/create-subdomain-order",
        { amount: totalPrice }
      );
      const { order } = data;

      if (!window.Razorpay) {
        console.error("Razorpay SDK not loaded.");
        navigate("/payment-failed", {
          state: { error: "Payment gateway not available. Please try again." },
        });
        return;
      }

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "NEET Navigator",
        description: "Student Payment",
        order_id: order.id, // Use order_id from backend
        prefill: { name, email, contact: mobile },
        handler: async (resp) => {
          try {
            // Verify payment signature on backend
            const ver = await axios.post(
              "http://localhost:5000/api/payment/verify-subdomain-payment",
              // "https://neetnavigator.com/admin/api/payment/verify-subdomain-payment",
              resp
            );
            if (!ver.data.success) {
              console.error("Razorpay signature verification failed:", ver.data.message);
              throw new Error(ver.data.message || "Payment verification failed.");
            }
 
            // Save Razorpay order
            await axios.post(
              "http://localhost:5000/api/save-razorpay-order",
              // "https://neetnavigator.com/admin/api/save-razorpay-order",
              {
                userId: userData.id,
                razorpay_order_id: resp.razorpay_order_id,
                razorpay_payment_id: resp.razorpay_payment_id,
                amount: totalPrice,
                billing_name: name,
                billing_email: email,
                billing_tel: mobile,
                billing_address: confirmAddress,
                billing_city: city,
                billing_state: state,
                billing_zip: pincode,
                studentRank: studentRankStore,
                packageId: selected.id,
              }
            );

            // Use webhook URL based on promo code entered
            const promoCodeLower = promoCode.trim().toLowerCase();
            const webhookUrlToUse = webhookUrls[promoCodeLower] || null;

            // Call webhook but don't block payment success on failure
            if (webhookUrlToUse) {
              try {
                await axios.post(webhookUrlToUse, {
                  student_name: name,
                  transaction_datetime: new Date().toLocaleString(),
                  order_id: resp.razorpay_order_id,
                  promo_code_used: promoCodeLower,
                });
              } catch (webhookErr) {
                console.warn("Webhook post failed:", webhookErr);
              }
            }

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
          } catch (innerErr) {
            console.error("Payment handler error or webhook error:", innerErr);
            const errorStatus = innerErr.response?.status;
            const errorMessage = innerErr.response?.data?.message || innerErr.message || "Unknown error during payment processing.";
            navigate("/payment-failed", {
              state: { error: errorMessage, status: errorStatus },
            });
          }
        },
        theme: { color: "#3399cc" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error("Error initiating Razorpay payment:", err);
      const errorStatus = err.response?.status;
      const errorMessage = err.response?.data?.message || err.message || "Unable to initiate payment.";
      navigate("/payment-failed", {
        state: { error: errorMessage, status: errorStatus },
      });
    }
  };

  const handleViewColleges = () => {
    navigate("/college-list", {
      state: {
        paymentSuccessStatus: true,
        orderType: "999",
      },
    });
  };

  // Loading state
  if (isLoading) {
    return (
      <Grid container justifyContent="center" sx={{ mt: 5 }}>
        <Typography variant="h6">Loading payment status...</Typography>
      </Grid>
    );
  }

  // If user has already paid for this rank, show success message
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
                You have already paid for rank {studentRankStore}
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
              </Box>

              <Alert severity="info" sx={{ mt: 3, mb: 3 }}>
                You can directly view your college list without making another payment.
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
                  },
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
    <Grid
      container
      sx={{
        margin: {
          lg: "180px 0",
          md: "180px 0",
          sm: "20px 0",
          xs: "20px 0",
        },
      }}
    >
      <Grid item xs={12} md={12}>
        <Box>
          <TableContainer component={Paper}>
            <Table aria-label="customized table">
              <TableHead>
                <TableRow>
                  <StyledTableCell colSpan={3}>Cart Summary</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <StyledTableRow>
                  <StyledTableCell>
                    <Radio
                      checked={selected?.id === 999}
                      onChange={() =>
                        handleChange({
                          id: 999,
                          price: 999,
                          attempt: 1,
                          state: 36,
                        })
                      }
                      value={999}
                      id={`check-box-${999}`}
                      name={`radio-buttons-${999}`}
                      inputProps={{ "aria-label": 999 }}
                      disabled={false}
                    />
                  </StyledTableCell>
                  <StyledTableCell component="td" scope="row">
                    {`All States`}
                    <span style={{ fontSize: 16, color: "red" }}>**</span>
                  </StyledTableCell>
                  <StyledTableCell>₹ 999</StyledTableCell>
                </StyledTableRow>
              </TableBody>
              <TableFooter>
                <TableRow>
                  <StyledTableCell colSpan={2}>SubTotal</StyledTableCell>
                  <StyledTableCell>₹ {discountedPrice.toFixed(2)}</StyledTableCell>
                </TableRow>
                {isCouponApplied && (
                  <TableRow>
                    <StyledTableCell colSpan={2}>Discount ({discountPercent}%)</StyledTableCell>
                    <StyledTableCell>- ₹ {(originalPrice - discountedPrice).toFixed(2)}</StyledTableCell>
                  </TableRow>
                )}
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
                    <Typography variant="p" component="p" sx={{ fontSize: "16px", color: "#c45500" }}>
                      Have Promo Code ?
                    </Typography>
                  </StyledTableCell>
                  <StyledTableCell colSpan={2}>
                    <Stack direction="row" spacing={1} alignItems="center">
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
                          readOnly: isCouponApplied,
                        }}
                      />
                      <Button
                        onClick={handleApplyCoupon}
                        variant="contained"
                        disabled={!promoCode.trim() || isCouponApplied}
                      >
                        {isCouponApplied ? "Applied" : "Apply"}
                      </Button>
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
                      {isCouponApplied && !error && (
                        <Alert severity="success" sx={{ mb: 2 }}>
                          {helperText}
                        </Alert>
                      )}
                      <Button
                        onClick={handleRazorpayPayment}
                        disabled={!selected || totalPrice === 0}
                        sx={{
                          fontSize: "25px",
                          padding: "22px",
                          border: "1px solid #1366ce",
                          mt: 2,
                          mb: 4,
                          color: "#fff",
                          backgroundColor: selected && totalPrice > 0 ? "#1366ce" : "#ccc",
                          height: "50px",
                          "&:hover": {
                            backgroundColor: selected && totalPrice > 0 ? "#0f4fa3" : "#ccc",
                          },
                        }}
                      >
                        Pay with Razorpay
                      </Button>
                      <span style={{ fontSize: 12, color: "black" }}>
                        * NEET Navigator plays no role in taxes and charges levied by the government.
                      </span>
                      <br />
                      <span style={{ fontSize: 16, color: "red" }}>
                        ** Fair usage policy applied. The report has been truncated to have top 50 colleges from all states in India based on the entered rank. If you have any query, kindly contact us at +91 99103 75900.
                      </span>
                    </Stack>
                  </StyledTableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        </Box>
      </Grid>
    </Grid>
  );
};

export default CheckoutFormRank;
