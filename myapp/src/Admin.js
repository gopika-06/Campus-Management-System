
import { useEffect, useState } from "react";
import Swal from 'sweetalert2';
import axios from 'axios';

const Admin = ({ handleLogout }) => {
  const [page, setPage] = useState("student");
  const [department, setDepartment] = useState("CSE");
  const [year, setYear] = useState("1st");
  const [students, setStudents] = useState({});
  const [notices, setNotices] = useState([]);

  const [newStudent, setNewStudent] = useState({ name: "", rollNo: "", DOB: "", contact: "", email: "" });
  const [newFaculty, setNewFaculty] = useState({ name: "", designation: "", contact: "", email: "" });
  const [newCourse, setNewCourse] = useState({ courseName: "", faculty: "" });
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [showStudentForm, setShowStudentForm] = useState(false);
  const [showFacultyForm, setShowFacultyForm] = useState(false);
  const [showCourseForm, setShowCourseForm] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      const [studentRes, facultyRes, courseRes, noticeRes] = await Promise.all([
        axios.get("http://localhost:5000/api/students"),
        axios.get("http://localhost:5000/api/faculty"),
        axios.get("http://localhost:5000/api/courses"),
        axios.get("http://localhost:5000/api/notices")
      ]);

      const dataByDept = {};

      studentRes.data.forEach(stu => {
        const { department, year } = stu;
        dataByDept[department] = dataByDept[department] || { faculty: [], Courses: {} };
        dataByDept[department][year] = dataByDept[department][year] || [];
        dataByDept[department][year].push(stu);
      });

      facultyRes.data.forEach(fac => {
        const { department } = fac;
        dataByDept[department] = dataByDept[department] || { faculty: [], Courses: {} };
        dataByDept[department].faculty.push(fac);
      });

      courseRes.data.forEach(course => {
        const { department, year } = course;
        dataByDept[department] = dataByDept[department] || { faculty: [], Courses: {} };
        dataByDept[department].Courses[year] = dataByDept[department].Courses[year] || [];
        dataByDept[department].Courses[year].push(course);
      });

      setStudents(dataByDept);
      setNotices(noticeRes.data);
    };

    fetchAll();
  }, []);

  const handleAddStudent = async () => {
    if (!newStudent.name || !newStudent.rollNo) {
      return Swal.fire({ title: "Error", text: "Fill all fields", icon: "error", toast: true, position: "top-right", timer: 2000 });
    }
    const student = { ...newStudent, department, year };
    const res = await axios.post("http://localhost:5000/api/students", student);
    const updated = { ...students };
    updated[department] = updated[department] || { faculty: [], Courses: {} };
    updated[department][year] = [...(updated[department][year] || []), res.data];
    setStudents(updated);
    setNewStudent({ name: "", rollNo: "", DOB: "", contact: "", email: "" });
    setShowStudentForm(false);
   
  };

  const handleDeleteStudent = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    const updated = { ...students };
    updated[department][year] = updated[department][year].filter(s => s._id !== id);
    setStudents(updated);
  };

  const handleAddFaculty = async () => {
    if (!newFaculty.name || !newFaculty.designation) return;
    const res = await axios.post("http://localhost:5000/api/faculty", { ...newFaculty, department });
    const updated = { ...students };
    updated[department].faculty.push(res.data);
    setStudents(updated);
    setNewFaculty({ name: "", designation: "", contact: "", email: "" });
    setShowFacultyForm(false);
  };

  const handleDeleteFaculty = async (id) => {
    await axios.delete(`http://localhost:5000/api/faculty/${id}`);
    const updated = { ...students };
    updated[department].faculty = updated[department].faculty.filter(f => f._id !== id);
    setStudents(updated);
  };

  const handleAddCourse = async () => {
    if (!newCourse.courseName || !newCourse.faculty) return;
    const res = await axios.post("http://localhost:5000/api/courses", { ...newCourse, department, year });
    const updated = { ...students };
    updated[department].Courses[year] = [...(updated[department].Courses[year] || []), res.data];
    setStudents(updated);
    setNewCourse({ courseName: "", faculty: "" });
    setShowCourseForm(false);
  };

  const handleDeleteCourse = async (id) => {
    await axios.delete(`http://localhost:5000/api/courses/${id}`);
    const updated = { ...students };
    updated[department].Courses[year] = updated[department].Courses[year].filter(c => c._id !== id);
    setStudents(updated);
  };

  const handleAddNotice = async () => {
    const res = await axios.post("http://localhost:5000/api/notices", { title, description });
    setNotices(prev => [res.data, ...prev]);
    setTitle("");
    setDescription("");
  };

  const handleDeleteNotice = async (id) => {
    await axios.delete(`http://localhost:5000/api/notices/${id}`);
    setNotices(prev => prev.filter(n => n._id !== id));
  };

  const handleLogoutClick = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, log out!"
    }).then((result) => {
      if (result.isConfirmed) {
        handleLogout();
        Swal.fire({ title: "Logged Out!", text: "You have been logged out.", icon: "success", showConfirmButton: false, timer: 2000 });
      }
    });
  };

    return (
      <center>
        <div style={{padding:"10px",background:"linear-gradient(to right,rgb(142, 145, 153), #182848)"}}>
      <h1 style={{marginTop:"0px"}}>Admin Panel</h1>
      <button onClick={() => setPage("student")}>Show Students</button>
      <button onClick={()=>setPage("faculty")}>Show Faculty</button>
      <button onClick={()=>setPage("course")}>Show courses</button>
      <button onClick={()=>setPage("notice")} style={{position:"fixed",top:"10px", right:"90px",zIndex:"1000",width:"70px"}}>Notice</button>
      </div>
      <br/>
      <label>Select Department: </label>
      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          {students && Object.keys(students).map(dep => (
              <option key={dep} value={dep}>{dep}</option>
          ))}
      </select>
      <br/>
      <br/>
      {page==="student" && (
      <div>
      <label> Select Year: </label>
      <select value={year} onChange={(e) => setYear(e.target.value)}>
          {students[department] && Object.keys(students[department]).map(yr => (
              yr !== "faculty" && <option key={yr} value={yr}>{yr}</option> 
          ))}
      </select>
<br/>
      {/* Display Students or Faculty based on toggle */}
      <h3>{`Students List (${department})`}</h3>
      
      <table border="1">
          <thead>
              <tr>
                  <th>Name</th>
                  <th>Roll no</th>
                  <th>DOB</th>
                  <th>ContactNumber</th>
                  <th>Email</th>
                  <th>Action</th>
              </tr>
          </thead>
          <tbody>                     
 {students[department] && students[department][year] && students[department][year].length > 0 ? (
                students[department][year].map((student, index) => (
                            <tr key={index}>
                                <td>{student.name}</td>
                                <td>{student.rollNo}</td>
                                <td>{student.DOB}</td>
                                <td>{student.contact}</td>
                                <td>{student.email}</td>
                                <td>
                      <button onClick={() => handleDeleteStudent(student._id)}>Delete</button>
                    </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6">No students available</td>
                        </tr>
                    )}
                </tbody>
            </table>
            <br/>
            <button onClick={() => setShowStudentForm(!showStudentForm)} >
          {showStudentForm ? "Cancel Student Addition" : "Add Student"}
      </button>
      {/* Add New Student */}
      {showStudentForm && (
        <div>
        <h3>Add Student</h3>
      <input type="text" placeholder="Name" value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} />
      <input type="text" placeholder="Roll No" value={newStudent.rollNo} onChange={(e) => setNewStudent({ ...newStudent, rollNo: e.target.value })} />
      <input type="date" placeholder="DOB" value={newStudent.DOB} onChange={(e) => setNewStudent({ ...newStudent, DOB: e.target.value })} />
      <input type="text" placeholder="Contact" value={newStudent.contact} onChange={(e) => setNewStudent({ ...newStudent, contact: e.target.value })} />
      <input type="email" placeholder="Email" value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} />
      <button onClick={handleAddStudent}>Add Student</button>
      </div>
      )}
      </div>
      )}
      {page==="faculty" && (<div>
        <h3>{`Faculty List (${department})`}</h3>
  <table border="1">
          <thead>
              <tr>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>ContactNumber</th>
                  <th>Email</th>
                  <th>Action</th>
              </tr>
          </thead>
          <tbody>
  {students[department] && students[department].faculty && students[department].faculty.length > 0 ? (
                students[department].faculty.map((faculty, index) => (
        <tr key={index}>
            <td>{faculty.name}</td>
            <td>{faculty.designation}</td>
            <td>{faculty.contact}</td>
            <td>{faculty.email}</td>
            <td>
                      <button onClick={() => handleDeleteFaculty(faculty._id)}>Delete</button>
                    </td>
        </tr>
    ))
) : (
    <tr>
        <td colSpan="4">No faculty available</td>
    </tr>
)}  </tbody>
    </table>
    <br/>
    <button onClick={() => setShowFacultyForm(!showFacultyForm)} >
      {showFacultyForm ? "Cancel Faculty Addition" : "Add Faculty"}
  </button>
      {/* Add Faculty Form */}
      {showFacultyForm && (
          <div>
              <h3>Add New Faculty</h3>
              <input type="text" placeholder="Faculty Name" value={newFaculty.name} onChange={(e) => setNewFaculty({ ...newFaculty, name: e.target.value })} />
              <input type="text" placeholder="Designation" value={newFaculty.designation} onChange={(e) => setNewFaculty({ ...newFaculty, designation: e.target.value })} />
              <input type="text" placeholder="Contact" value={newFaculty.contact} onChange={(e) => setNewFaculty({ ...newFaculty, contact: e.target.value })} />
              <input type="email" placeholder="Email" value={newFaculty.email} onChange={(e) => setNewFaculty({ ...newFaculty, email: e.target.value })} />
              <button onClick={handleAddFaculty}>Add Faculty</button>
          </div>
      )}
      </div>)}
      
      {page==="course" && (
       <div>
       <label>Select Year: </label>
       <select value={year} onChange={(e) => setYear(e.target.value)}>
           {students[department] && Object.keys(students[department]).map(yr => (
               yr !== "faculty" && <option key={yr} value={yr}>{yr}</option> // Exclude faculty from year selection
           ))}
       </select>
       <br/>
       {/* Display Students or Courses based on toggle */}
       <h3>{`Courses List (${department} - ${year})`}</h3>
       
       <table border="1">
           <thead>
               <tr>
                   <th>Course Name</th>
                   <th>Faculty</th>
                   <th>Action</th>
               </tr>
           </thead>
           <tbody> 
            {students[department] && students[department].Courses && students[department].Courses[year] && students[department].Courses[year].length > 0 ? (
                students[department].Courses[year].map((course, index) => (    
                <tr key={index}>
                    <td>{course.courseName}</td>
                    <td>{course.faculty}</td>
                    <td>
                      <button onClick={() => handleDeleteCourse(course._id)}>Delete</button>
                    </td>
                </tr>
            ))
        ) : (
            <tr>
                <td colSpan="2">No courses available</td>
            </tr>
        )}
           </tbody>
       </table>
       <button onClick={() => setShowCourseForm(!showCourseForm)}>
    {showCourseForm ? "Cancel Course Addition" : "Add Course"}
</button>

       {showCourseForm && (
    <div>
        <h3>Add New Course</h3>
        <input
            type="text"
            placeholder="Course Name"
            value={newCourse.courseName}
            onChange={(e) => setNewCourse({ ...newCourse, courseName: e.target.value })}
        />
        <input
            type="text"
            placeholder="Faculty Name"
            value={newCourse.faculty}
            onChange={(e) => setNewCourse({ ...newCourse, faculty: e.target.value })}
        />
        <button onClick={handleAddCourse}>Add Course</button>
    </div>
)}
     </div>
      )}
      {page==='notice' && (
        <div className="admin-section">
        <h2>Add Notice</h2>
        <input 
            type="text" 
            placeholder="Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
        /><br/>
        <br/>
        <textarea 
            placeholder="Description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
        /><br/>
        <button onClick={handleAddNotice}>Add Notice</button>

        <h3>Notices</h3>
        {notices.length === 0 ? (
            <p>No notices available</p>
        ) : (
            <ul>
                {notices.map((notice) => (
                    <li key={notice.id}>
                           <span>{notice.date}</span><br/><br/>
                        <strong>{notice.title}</strong>
                        <p>{notice.description}</p>
                        <button onClick={() => handleDeleteNotice(notice._id)} >Delete</button>
                    </li>
                ))}
            </ul>
        )}
    </div>
      )}
      
      <button onClick={handleLogoutClick} style={{position:"fixed",top:"10px", right:"10px",zIndex:"1000px",width:"70px"}}>Logout</button>
  </center>
    );
};

export default Admin;