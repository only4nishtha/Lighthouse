import React, { useEffect, useState } from "react";
import { findUser } from "../services/user";
import { getUserId } from "../services/serviceToken";
import { findStudent } from "../services/student";
import { useLocation } from "react-router-dom";
import { getPaymentDetail } from "../services/paymentOrder";
import { getAllUserFiles } from "../services/userFile";
import StudentReportsData from "../components/StudentData/StudentReportsData";

export default function StudentReports() {
  const location = useLocation()?.state || null;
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
        console.log("Calling API with userId:", userId);

        const userRes = await findUser(userId);
        if (!userRes.data.error) {
          setUserDetail(userRes.data.result);

          const studentId = userRes.data.result.student.id;
          const studentRes = await findStudent(studentId);
          if (!studentRes.data.error) {
            setStudentDetail(studentRes.data.result);

            const paymentRes = await getPaymentDetail();
            if (!paymentRes.data.error) {
              setPaymentStatusData(paymentRes.data.result);

              // 🔍 Fetch reports
              const fileRes = await getAllUserFiles({ userId });
              console.log("📥 API response:", fileRes.data);
              if (!fileRes.data.error) {
                setStudentPdfReport(fileRes.data.result);
              } else {
                console.error("❌ Error fetching reports:", fileRes.data.message);
              }
            } else {
              console.error("❌ Payment detail fetch error:", paymentRes.data.message);
            }
          } else {
            console.error("❌ Student fetch error:", studentRes.data.message);
          }
        } else {
          console.error("❌ User fetch error:", userRes.data.message);
        }
      } catch (err) {
        console.error("❌ Error fetching student report data:", err);
      }
    }

    getUserData();
  }, []);

  const successPaymentStatus = paymentStatusData.filter(
    (c) => c.order_status === "Success"
  );

  console.log("📄 studentPdfReport:", studentPdfReport);

  return (
    <StudentReportsData
      studentDetail={studentDetail}
      userDetail={userDetail}
      location={location}
      successPaymentStatus={successPaymentStatus}
      filterStudentPdfReport={studentPdfReport}
    />
  );
}
