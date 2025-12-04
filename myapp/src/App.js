import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Admin from './Admin';
import Faculty from './Faculty';
import Student from './Student';
import './App.css';
import Swal from 'sweetalert2';

export default function App() {
  const initialData = {
    CSE: {
      "1st": [
        { name: "Gopika", rollNo: "CSE101", DOB: "2007-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "Keerthi", rollNo: "CSE102", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "Oviya", rollNo: "CSE103", DOB: "2006-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "CSE104", DOB: "2007-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "2nd": [
        { name: "Gopika", rollNo: "CSE201", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "Keerthi", rollNo: "CSE202", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "Oviya", rollNo: "CSE203", DOB: "2005-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "CSE204", DOB: "2006-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "3rd": [
        { name: "Gopika", rollNo: "CSE301", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "Keerthi", rollNo: "CSE302", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "Oviya", rollNo: "CSE303", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "CSE304", DOB: "2005-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "4th": [
        { name: "Gopika", rollNo: "CSE401", DOB: "2003-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "Keerthi", rollNo: "CSE402", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "Oviya", rollNo: "CSE403", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "CSE404", DOB: "2003-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      faculty: [
        { name: "Dr. Smith", designation: "Professor", contact: "9876543210", email: "smith@example.com" },
        { name: "Dr. Johnson", designation: "Associate Professor", contact: "9876543211", email: "johnson@example.com" },
        { name: "Dr. Lee", designation: "Assistant Professor", contact: "9876543212", email: "lee@example.com" },
        { name: "Dr. Gupta", designation: "Lecturer", contact: "9876543213", email: "gupta@example.com" },
        { name: "Dr. Clark", designation: "Professor", contact: "9876543214", email: "clark@example.com" }
      ],
      Courses: {
        "1st": [
          { courseName: "Introduction to C", faculty: "Dr.Smith" },
          { courseName: "Mathematics I", faculty: "Dr.Lee" },
          { courseName: "Physics I", faculty: "Dr.Gupta" },
          { courseName: "English", faculty: "Dr.Clark" },
          { courseName: "Intoduction to computer science", faculty: "Dr.Johnson" }
        ],
        "2nd": [
          { courseName: "Data Structures", faculty: "Dr.Smith" },
          { courseName: "Mathematics II", faculty: "Dr.Lee" },
          { courseName: "Theory of Computation", faculty: "Dr.Gupta" },
          { courseName: "Operating System", faculty: "Dr.Clark" },
          { courseName: "Computer Networks", faculty: "Dr.Johnson" }
        ],
        "3rd": [
          { courseName: "Design and analysis of algorithm", faculty: "Dr.Smith" },
          { courseName: "Cloud Computing", faculty: "Dr.Lee" },
          { courseName: "Internet of things", faculty: "Dr.Gupta" },
          { courseName: "cyberSecurity", faculty: "Dr.Clark" },
          { courseName: "Internet of things", faculty: "Dr.Johnson" }
        ],
        "4th": [
          { courseName: "Deep Learning", faculty: "Dr.Smith" },
          { courseName: "Cryptography", faculty: "Dr.Lee" },
          { courseName: "Network security", faculty: "Dr.Gupta" },
          { courseName: "Data science", faculty: "Dr.Clark" },
          { courseName: "Software architecture", faculty: "Dr.Johnson" }
        ]
      }
    },
    ECE: {
      "1st": [
        { name: "Gopika", rollNo: "ECE101", DOB: "2007-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "ECE102", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "ECE103", DOB: "2006-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "ECE104", DOB: "2007-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "2nd": [
        { name: "Gopika", rollNo: "ECE201", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "ECEE202", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "ECEE203", DOB: "2005-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "ECE204", DOB: "2006-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "3rd": [
        { name: "Gopika", rollNo: "ECE301", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "ECE302", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "ECE303", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "ECE304", DOB: "2005-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "4th": [
        { name: "Gopika", rollNo: "ECE401", DOB: "2003-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "ECE402", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "ECE403", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "ECE404", DOB: "2003-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      faculty: [
        { name: "Dr. Joshi", designation: "Professor", contact: "9876543220", email: "joshi@example.com" },
        { name: "Dr. Agarwal", designation: "Associate Professor", contact: "9876543221", email: "agarwal@example.com" },
        { name: "Dr. Patil", designation: "Assistant Professor", contact: "9876543222", email: "patil@example.com" },
        { name: "Dr. Bansal", designation: "Lecturer", contact: "9876543223", email: "bansal@example.com" },
        { name: "Dr. Iyer", designation: "Professor", contact: "9876543224", email: "iyer@example.com" }
      ],
      Courses: {
        "1st": [
          { courseName: "Introduction to C", faculty: "Dr. Joshi" },
          { courseName: "Mathematics I", faculty: "Dr. Agarwal" },
          { courseName: "Physics for Electronics", faculty: "Dr. Patil" },
          { courseName: "English", faculty: "Dr. Bansal" },
          { courseName: "Basic Electrical Engineering", faculty: "Dr. Iyer" }
        ],
        "2nd": [
          { courseName: "Signals and Systems", faculty: "Dr. Joshi" },
          { courseName: "Mathematics II", faculty: "Dr. Agarwal" },
          { courseName: "Electronic Circuits", faculty: "Dr. Patil" },
          { courseName: "Digital Electronics", faculty: "Dr. Bansal" },
          { courseName: "Communication Systems", faculty: "Dr. Iyer" }
        ],
        "3rd": [
          { courseName: "Microprocessors & Microcontrollers", faculty: "Dr. Joshi" },
          { courseName: "VLSI Design", faculty: "Dr. Agarwal" },
          { courseName: "Embedded Systems", faculty: "Dr. Patil" },
          { courseName: "Control Systems", faculty: "Dr. Bansal" },
          { courseName: "Internet of Things", faculty: "Dr. Iyer" }
        ],
        "4th": [
          { courseName: "Wireless Communication", faculty: "Dr. Joshi" },
          { courseName: "Antenna & Wave Propagation", faculty: "Dr. Agarwal" },
          { courseName: "Robotics & Automation", faculty: "Dr. Patil" },
          { courseName: "Digital Image Processing", faculty: "Dr. Bansal" },
          { courseName: "Artificial Intelligence for ECE", faculty: "Dr. Iyer" }
        ]
      }
    },
    EEE: {
      "1st": [
        { name: "Gopika", rollNo: "EEE101", DOB: "2007-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "EEE102", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "EEE103", DOB: "2006-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "EEE104", DOB: "2007-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "2nd": [
        { name: "Gopika", rollNo: "EEE201", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "EEE202", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "EEE203", DOB: "2005-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "EEE204", DOB: "2006-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "3rd": [
        { name: "Gopika", rollNo: "EEE301", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "EEE302", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "EEE303", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "EEE304", DOB: "2005-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "4th": [
        { name: "Gopika", rollNo: "EEE401", DOB: "2003-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "EEE402", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "EEE403", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "EEE404", DOB: "2003-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      faculty: [
        { name: "Dr. Patel", designation: "Professor", contact: "9876543210", email: "patel@example.com" },
        { name: "Dr. Kumar", designation: "Associate Professor", contact: "9876543211", email: "kumar@example.com" },
        { name: "Dr. Sharma", designation: "Assistant Professor", contact: "9876543212", email: "sharma@example.com" },
        { name: "Dr. Singh", designation: "Lecturer", contact: "9876543213", email: "singh@example.com" },
        { name: "Dr. Verma", designation: "Professor", contact: "9876543214", email: "verma@example.com" }
      ],
      Courses: {
        "1st": [
          { courseName: "Basic Electrical Engineering", faculty: "Dr. Patel" },
          { courseName: "Mathematics I", faculty: "Dr. Kumar" },
          { courseName: "Physics I", faculty: "Dr. Sharma" },
          { courseName: "Engineering Mechanics", faculty: "Dr. Singh" },
          { courseName: "Introduction to Programming", faculty: "Dr. Verma" }
        ],
        "2nd": [
          { courseName: "Network Theory", faculty: "Dr. Patel" },
          { courseName: "Mathematics II", faculty: "Dr. Kumar" },
          { courseName: "Digital Electronics", faculty: "Dr. Sharma" },
          { courseName: "Electrical Machines I", faculty: "Dr. Singh" },
          { courseName: "Analog Electronics", faculty: "Dr. Verma" }
        ],
        "3rd": [
          { courseName: "Power Systems", faculty: "Dr. Patel" },
          { courseName: "Control Systems", faculty: "Dr. Kumar" },
          { courseName: "Microprocessors & Microcontrollers", faculty: "Dr. Sharma" },
          { courseName: "Electrical Machines II", faculty: "Dr. Singh" },
          { courseName: "Renewable Energy Systems", faculty: "Dr. Verma" }
        ],
        "4th": [
          { courseName: "Power Electronics", faculty: "Dr. Patel" },
          { courseName: "High Voltage Engineering", faculty: "Dr. Kumar" },
          { courseName: "Electric Drives", faculty: "Dr. Sharma" },
          { courseName: "Smart Grid Technology", faculty: "Dr. Singh" },
          { courseName: "Embedded Systems", faculty: "Dr. Verma" }
        ]
      }

    },
    IT: {
      "1st": [
        { name: "Gopika", rollNo: "IT101", DOB: "2007-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "IT102", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "IT103", DOB: "2006-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "IT104", DOB: "2007-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "2nd": [
        { name: "Gopika", rollNo: "IT201", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "IT202", DOB: "2006-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "IT203", DOB: "2005-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "IT204", DOB: "2006-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "3rd": [
        { name: "Gopika", rollNo: "IT301", DOB: "2005-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "IT302", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "IT303", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "IT304", DOB: "2005-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      "4th": [
        { name: "Gopika", rollNo: "IT401", DOB: "2003-05-10", contact: "9876543210", email: "gopika@example.com" },
        { name: "keerthi", rollNo: "IT402", DOB: "2004-08-15", contact: "9876543211", email: "keerthi@example.com" },
        { name: "oviya", rollNo: "IT403", DOB: "2004-02-20", contact: "9876543212", email: "oviya@example.com" },
        { name: "Divya", rollNo: "IT404", DOB: "2003-11-25", contact: "9876543213", email: "divya@example.com" },
      ],
      faculty: [
        { name: "Dr. Mehta", designation: "Professor", contact: "9876543215", email: "mehta@example.com" },
        { name: "Dr. Reddy", designation: "Associate Professor", contact: "9876543216", email: "reddy@example.com" },
        { name: "Dr. Joshi", designation: "Assistant Professor", contact: "9876543217", email: "joshi@example.com" },
        { name: "Dr. Gupta", designation: "Lecturer", contact: "9876543218", email: "gupta@example.com" },
        { name: "Dr. Nair", designation: "Professor", contact: "9876543219", email: "nair@example.com" }
      ],
      Courses: {
        "1st": [
          { courseName: "Introduction to Programming", faculty: "Dr. Mehta" },
          { courseName: "Mathematics I", faculty: "Dr. Reddy" },
          { courseName: "Computer Organization", faculty: "Dr. Joshi" },
          { courseName: "English Communication", faculty: "Dr. Gupta" },
          { courseName: "Fundamentals of IT", faculty: "Dr. Nair" }
        ],
        "2nd": [
          { courseName: "Data Structures & Algorithms", faculty: "Dr. Mehta" },
          { courseName: "Mathematics II", faculty: "Dr. Reddy" },
          { courseName: "Database Management Systems", faculty: "Dr. Joshi" },
          { courseName: "Operating Systems", faculty: "Dr. Gupta" },
          { courseName: "Computer Networks", faculty: "Dr. Nair" }
        ],
        "3rd": [
          { courseName: "Software Engineering", faculty: "Dr. Mehta" },
          { courseName: "Cloud Computing", faculty: "Dr. Reddy" },
          { courseName: "Web Technologies", faculty: "Dr. Joshi" },
          { courseName: "Cybersecurity", faculty: "Dr. Gupta" },
          { courseName: "Machine Learning", faculty: "Dr. Nair" }
        ],
        "4th": [
          { courseName: "Blockchain Technology", faculty: "Dr. Mehta" },
          { courseName: "Big Data Analytics", faculty: "Dr. Reddy" },
          { courseName: "IoT and Smart Systems", faculty: "Dr. Joshi" },
          { courseName: "Artificial Intelligence", faculty: "Dr. Gupta" },
          { courseName: "Software Project Management", faculty: "Dr. Nair" }
        ]
      }
    }
  };

  const [students, setStudents] = useState(initialData);
  const [notices, setNotices] = useState([]);
  const [role, setRole] = useState(null);
  const [selectedRole, setSelectedRole] = useState("");
  const [password, setPassword] = useState("");
  const [studentLeaves, setStudentLeaves] = useState([]);


  const addNotice = (title, description) => {
    const newNotice = {
      id: Date.now(),
      title,
      description,
      date: new Date().toLocaleDateString(),
    };
    setNotices([newNotice, ...notices]); // Latest notices at the top
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedRole === 'admin' && password === "admin") {
      setRole('admin');
      Swal.fire({
        title: `Welcome, admin!`,
        text: "You have successfully logged in.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });

    } else if (selectedRole === 'faculty' && password === "faculty") {
      setRole('faculty');
      Swal.fire({
        title: `Welcome, Faculty!`,
        text: "You have successfully logged in.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });

    } else {
      Swal.fire({
        title: "Invalid Credentials!",
        text: "Please check your role and password and try again.",
        icon: "error",
        showConfirmButton: false,
        timer: 2000,
      });

    }
    setSelectedRole("");
    setPassword("");
  };

  const handleLogout = () => {
    setRole(null);
    setSelectedRole("");
    setPassword("");
  };

  return (
    <Router>
      <div className="dashboard">
        <Routes>
          <Route path="/" element={!role ? (
            <center>
              <div className="login-container">
                <h1 style={{ padding: "20px", background: "linear-gradient(to right,rgb(142, 145, 153), #182848)", marginTop: "0px", width: "100%" }}>
                  Campus Management System
                </h1>
                <div className="login">
                  <h1 style={{ marginTop: "50px", padding: "40px" }}>Login Page</h1>
                  <form onSubmit={handleSubmit} style={{ padding: "10px" }}>
                    <input
                      type="text"
                      placeholder="Role"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      required
                      style={{ width: "250px" }}
                    />
                    <br /><br />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      style={{ width: "250px" }}
                    />
                    <br /><br />
                    <button type="submit" style={{ width: "60px" }}>Login</button>
                  </form>
                  {/* ✅ Button to go to Student Page */}

                  <Link to="/student">
                    <button style={{ marginTop: "50px", width: "150px" }}>Go to Student</button>
                  </Link>

                </div>
                <footer
                  style={{
                    marginTop: "80px",
                    padding: "30px",
                    background: "linear-gradient(to right, rgb(142, 145, 153), #182848)",
                    width: "100%",
                    color: "white",
                    position: "relative",
                    bottom: "0",
                    fontSize: "16px",
                    boxShadow: "0px -3px 10px rgba(0, 0, 0, 0.2)",
                    display: "flex",
                    justifyContent: "space-around", // Centers content better
                    alignItems: "flex-start",
                  }}
                >
                  {/* About Us Section - Left Side */}
                  <div style={{ textAlign: "left", width: "45%" }}>
                    <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>About Us</h3>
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

                  {/* Contact Us Section - Adjusted Alignment */}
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




              </div>
            </center>
          ) : <Navigate to={`/${role}`} />} />
          <Route path="/student" element={<Student handleLogout={handleLogout} students={students} notices={notices} studentLeaves={studentLeaves} setStudentLeaves={setStudentLeaves} />} />
          <Route path="/admin" element={role === "admin" ? <Admin handleLogout={handleLogout} students={students} setStudents={setStudents} addNotice={addNotice} notices={notices} setNotices={setNotices} /> : <Navigate to="/" />} />
          <Route path="/faculty" element={role === "faculty" ? <Faculty handleLogout={handleLogout} students={students} setStudents={setStudents} notices={notices} studentLeaves={studentLeaves} setStudentLeaves={setStudentLeaves} /> : <Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

