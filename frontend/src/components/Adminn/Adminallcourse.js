import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../user/AllCourses.css";
import { jsPDF } from "jspdf";

export default function AdminallCourses() {
    const [courses, setCourses] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [inputWidth, setInputWidth] = useState(150);
    const navigate = useNavigate();

    useEffect(() => {
        function getCourses() {
            axios.get("http://localhost:8000/course")
                .then((res) => {
                    console.log("Course Data:", res.data);
                    setCourses(res.data);
                })
                .catch((err) => {
                    alert(err.message);
                });
        }
        getCourses();
    }, []);

    const filteredCourses = courses.filter(course => {
        const searchTerm = searchQuery.toLowerCase();
        return (
            course.course_name.toLowerCase().includes(searchTerm) ||
            course.course_category.toLowerCase().includes(searchTerm)
        );
    });

    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        setInputWidth(150 + query.length * 10);
    };

    const generatePDF = () => {
        const doc = new jsPDF();
        let y = 10;

        doc.setFontSize(18);
        doc.text("All Courses Report", 14, y);
        y += 10;

        filteredCourses.forEach((course, index) => {
            doc.setFontSize(12);
            doc.text(`Course ${index + 1}`, 14, y);
            y += 6;
            doc.text(`Name: ${course.course_name}`, 14, y);
            y += 6;
            doc.text(`Category: ${course.course_category}`, 14, y);
            y += 6;
            doc.text(`Level: ${course.course_level}`, 14, y);
            y += 6;
            doc.text(`Duration: ${course.course_duration}`, 14, y);
            y += 6;

            const descLines = doc.splitTextToSize(`Description: ${course.course_description}`, 180);
            doc.text(descLines, 14, y);
            y += descLines.length * 6;

            y += 4;

            if (y > 270) {
                doc.addPage();
                y = 10;
            }
        });

        doc.save("All_Courses_Report.pdf");
    };

    return (
        <div className="course-container">
            <h1 class="white-text">All Courses</h1>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search by course name or category..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    style={{ width: `${inputWidth}px` }}
                />
            </div>

            <button style={styles.navButton} onClick={() => navigate("/add-course")}>
                        Add New Course
                    </button>



            <div className="course-grid">
                {filteredCourses.map((course, index) => (
                    <div key={index} className="course-card">
                        <h2>{course.course_name}</h2>
                        <p><strong>Category:</strong> {course.course_category}</p>
                        <p><strong>Level:</strong> {course.course_level}</p>
                        <p><strong>Duration:</strong> {course.course_duration}</p>
                        <p><strong>Description:</strong> {course.course_description}</p>
                        <button
                            className="view-button"
                            onClick={() => navigate(`/adminviewone/${course._id}`)}
                        >
                            View Course Details
                        </button>
                    </div>
                ))}
            </div>

            <div style={{ marginBottom: "50px" }}>
                <button className="pdf-button" onClick={generatePDF}>
                    Download PDF
                </button>
            </div>
        </div>
    );
    
}

const styles = {
    navButton: {
      padding: '2px 6px',
      fontSize: '18px',
      height: '28px',          
      lineHeight: '1.2',  
      width: '150px',
      height: '50px',      
      borderRadius: '4px',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
    },

   
  };
  
  
