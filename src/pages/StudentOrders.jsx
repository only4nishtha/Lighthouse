import React, { useEffect, useState } from "react";
import { findUser } from "../services/user";
import { getUserId } from "../services/serviceToken";
import { findStudent } from "../services/student";
import { useLocation } from "react-router-dom";
import { getPaymentDetail } from "../services/paymentOrder";
import StudentOrderData from "../components/StudentData/StudentOrdersData";
import { getAllUserFiles } from "../services/userFile";

export default function StudentOrders() {
  const location = useLocation().state;
  const [userDetail, setUserDetail] = useState({
    name: "",
    email: "",
    mobile: "",
  });
  const [studentDetail, setStudentDetail] = useState({
    gender: "",
    stateId12th: "",
    stateId10th: "",
    isPhCandidate: "",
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
      state: { name: "" },
      city: { name: "" },
    },
  });
   
  const [paymentStatusData, setPaymentStatusData] = useState([]);
  const [studentPdfReport, setStudentPdfReport] = useState([]);

  const userId = getUserId();
  useEffect(() => {
     window.scrollTo(0, 0);
    async function getUserData() {
      try {
        const userRes = await findUser(userId);
        setUserDetail(userRes.data.result);
        if (!userRes.data.result.error) {
          const studentId = userRes.data.result.student.id;
          const studentRes = await findStudent(studentId);
          setStudentDetail(studentRes.data.result);
          if (!studentRes.data.result.error) {
            const paymentRes = await getPaymentDetail();
            setPaymentStatusData(paymentRes.data.result || []);
            if (!paymentRes.data.result.error) {
              const fileRes = await getAllUserFiles();
              setStudentPdfReport(fileRes.data.result);
            }
          }
        }
      } catch (err) {
        console.error("error", err);
      }
    }
    getUserData();
  }, []);

  const successPaymentStatus = paymentStatusData.filter(
    (c) => c.order_status === "Success" || c.tracking_id
  );

  return (
    <StudentOrderData
      studentDetail={studentDetail}
      userDetail={userDetail}
      location={location}
      successPaymentStatus={successPaymentStatus}
    />
  );
}