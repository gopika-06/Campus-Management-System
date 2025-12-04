import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import LeaveForm from "./LeaveForm";
import Swal from "sweetalert2";
import axios from "axios";

const Student = ({ handleLogout,  studentLeaves, setStudentLeaves }) => {
  const [studentDetails, setStudentDetails] = useState({ name: "", rollNo: "" });
  const [foundStudent, setFoundStudent] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [page, setPage] = useState("login");
  const [studentLeaveRequests, setStudentLeaveRequests] = useState([]);
  const [notices, setNotices] = useState([]);

useEffect(() => {
  axios.get("http://localhost:5000/api/notices")
    .then((res) => setNotices(res.data))
    .catch((err) => console.error("Failed to fetch notices:", err));
}, []);

  const confirmLogout = () => {
    Swal.fire({
      title: "Logged Out!",
      text: "You have been logged out.",
      icon: "success",
      showConfirmButton: false,
      timer: 2000,
    });
    handleLogout();
  };

  const handleLogin = async () => {
    const { name, rollNo } = studentDetails;
    if (!name || !rollNo) {
      Swal.fire({
        title: "Incomplete Details!",
        text: "Please enter both name and roll number.",
        icon: "warning",
        toast: true,
        position: "top-right",
        showConfirmButton: false,
      });
      return;
    }

    try {
      const res = await axios.get("http://localhost:5000/api/students");
      const student = res.data.find(
        (stu) => stu.name === name && stu.rollNo === rollNo
      );

      if (student) {
        setFoundStudent(student);
        const courseRes = await axios.get("http://localhost:5000/api/courses");
        const enrolled = courseRes.data.filter(
          (course) => course.department === student.department && course.year === student.year
        );
        setEnrolledCourses(enrolled);

         const leaveRes = await axios.get(`http://localhost:5000/api/leaves/${rollNo}`);
        setStudentLeaveRequests(leaveRes.data);
        setStudentLeaves(leaveRes.data);

        Swal.fire({
          title: `Welcome, ${student.name}!`,
          text: "You have successfully logged in.",
          icon: "success",
          showConfirmButton: false,
          timer: 2000,
        });
        setPage("dashboard");
      } else {
        Swal.fire({
          title: "Student Not Found!",
          text: "Please check your details and try again.",
          icon: "error",
          toast: true,
          position: "top-right",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    } catch (err) {
      console.error("Login fetch error:", err);
    }
  };

  const handleLeaveSubmit = async (request) => {
  if (!foundStudent) {
    Swal.fire({
      title: "Login Required",
      text: "You need to log in before applying for leave.",
      icon: "error",
      confirmButtonText: "OK",
    });
    return;
  }

  const newRequest = { ...request, status: "Pending", rollNo: foundStudent.rollNo, studentName: foundStudent.name };

  try {
    const res = await axios.post("http://localhost:5000/api/leaves", newRequest);
    setStudentLeaves([...studentLeaves, res.data]);
    setStudentLeaveRequests([...studentLeaveRequests, res.data]);

    Swal.fire({
      title: "Leave Request Submitted!",
      text: "Your leave request has been submitted successfully.",
      icon: "success",
      toast: true,
      position: "top-right",
      showConfirmButton: false,
      timer: 3000,
    });
  } catch (err) {
    console.error("Error submitting leave:", err);
    Swal.fire("Error", "Could not submit leave request", "error");
  }
};

  return (
    <center>
      <header><h1 style={{ padding: "30px", background: "linear-gradient(to right,rgb(142, 145, 153), #182848)", marginTop: "0px" }}>Student Portal</h1></header>

      {page === "login" && (
        <div>
          <div className="student-login">
            <h3>Login</h3>
            <h5>*Enter details as it is in records*</h5>

            <input type="text" placeholder="Name" value={studentDetails.name} onChange={(e) => setStudentDetails({ ...studentDetails, name: e.target.value })} /><br /><br />
            <input type="text" placeholder="Roll No" value={studentDetails.rollNo} onChange={(e) => setStudentDetails({ ...studentDetails, rollNo: e.target.value })} /><br /><br />
            <button onClick={handleLogin}>Login</button>
            
          </div>
          <Link to="/">
            <button onClick={confirmLogout} style={{ position: "fixed", top: "10px", right: "10px", zIndex: "1000", width: "70px" }}>Logout</button>
          </Link>
</div>
      )}

      {page === "dashboard" && foundStudent && (
        <div>
          <h3>Welcome, {foundStudent.name}</h3>
          <h4>Department: {foundStudent.department} | Year: {foundStudent.year}</h4>

          <h3>Your Courses</h3>
          <table border="1">
            <thead>
              <tr>
                <th>Course Name</th>
                <th>Faculty</th>
                <th>Grade Points</th>
                <th>Attendance</th>
              </tr>
            </thead>
            <tbody>
              {enrolledCourses.length > 0 ? (
                enrolledCourses.map((course, index) => {
                  const studentGrade = foundStudent.grades?.[course.courseName] || "Not graded yet";
                 const courseAttendance = foundStudent.attendance?.filter(a => a.courseName === course.courseName) || [];
const presentCount = courseAttendance.filter(a => a.status === "Present").length;
const total = courseAttendance.length;
const attendancePercentage = total ? ((presentCount / total) * 100).toFixed(1) + "%" : "0%";


                  return (
                    <tr key={index}>
                      <td>{course.courseName}</td>
                      <td>{course.faculty}</td>
                      <td>{studentGrade}</td>
                      <td>{attendancePercentage}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4">No courses available</td>
                </tr>
              )}
            </tbody>
          </table>
          </div>
      )}

      {page === "leave" && foundStudent && (
        <div>
          <LeaveForm onSubmit={handleLeaveSubmit} studentName={foundStudent.name} studentRollno={foundStudent.rollNo} />

          <h4>Your Leave Requests:</h4>
          <ul>
            {studentLeaveRequests.map((req, index) => (
              <li key={index}>
                {req.reason} ({req.startDate} to {req.endDate}) - Status: <b>{req.status}</b>
              </li>
            ))}
          </ul>

          <button onClick={() => setPage("dashboard")}>Back</button>
        </div>
      )}

      {page === "notice" && (
        <div className="student-section">
          <h2>Notice Board</h2>
          {notices.length === 0 ? (
            <p>No notices available</p>
          ) : (
            <ul>
              {notices.map((notice) => (
                <li key={notice.id}>
                  <span>{notice.date}</span><br /><br />
                  <strong>{notice.title}</strong>
                  <p>{notice.description}</p>
                </li>
              ))}
            </ul>
          )}
          <button onClick={() => setPage("dashboard")}>Back</button><br />
          <br/><br/><br/><br/><br/><br/>
          <br/>
          <br/>

        </div>
      )}

      {foundStudent && page !== "login" && (
        <>
          <button onClick={() => setPage("notice")} style={{ position: "fixed", top: "10px", right: "90px", zIndex: "1000", width: "70px" }}>Notice</button>
          <button onClick={() => setPage("leave")} style={{ position: "fixed", top: "10px", right: "172px", zIndex: "1000", width: "85px" }}>Leaveform</button>
          <Link to="/">
            <button onClick={confirmLogout} style={{ position: "fixed", top: "10px", right: "10px", zIndex: "1000", width: "70px" }}>Logout</button>
          </Link>
        </>
      )}

      <footer
        style={{
          marginTop: "50px",
          padding: "30px",
          background: "linear-gradient(to right, rgb(142, 145, 153), #182848)",
          width: "100%",
          color: "white",
          position: "relative",
          bottom: "0",
          fontSize: "16px",
          boxShadow: "0px -3px 10px rgba(0, 0, 0, 0.2)",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-start",
        }}
      >
        <div style={{ textAlign: "left", width: "45%" }}>
          <h3 style={{ fontSize: "20px" }}>About Us</h3>
          <p style={{ margin: "5px 0" }}>
            Campus Management System is designed to streamline and enhance campus
            operations, ensuring seamless communication between students, faculty,
            and administration.
          </p>
          <p style={{ margin: "5px 0" }}>
            Our system helps in managing student records, faculty operations,
            and academic courses efficiently.
          </p>
          <p style={{ margin: "5px 0", fontWeight: "bold", fontSize: "18px" }}>
            &copy; {new Date().getFullYear()} Campus Management System
          </p>
        </div>

        <div style={{ textAlign: "left", width: "45%" }}>
          <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Contact Us</h3>
          <p style={{ margin: "5px 0", fontWeight: "bold" }}>Karpagam College of Engineering</p>
          <p style={{ margin: "5px 0" }}>Myleripalayam, Coimbatore</p>
          <p style={{ margin: "5px 0" }}>
            <b>Email:</b>
            <a href="mailto:www.kce@ac.in" style={{ color: "#FFD700", textDecoration: "none", marginLeft: "5px" }}>
              www.kce@ac.in
            </a>
          </p>
        </div>
      </footer>
    </center>
  );
};

export default Student;