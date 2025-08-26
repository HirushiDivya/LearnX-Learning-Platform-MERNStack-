import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminEnrollments() {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:8000/admin/enrolls")
            .then((response) => {
                if (Array.isArray(response.data.requests)) {
                    const updatedEnrollments = response.data.requests.map((enrollment) => ({
                        ...enrollment,
                        status: enrollment.status || "denied",
                    }));
                    setEnrollments(updatedEnrollments);
                } else {
                    console.error("Unexpected API response:", response.data);
                    setEnrollments([]);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching enrollments:", error);
                setError("Failed to fetch enrollments");
                setLoading(false);
            });
    }, []);

    const handleUpdateEnrollment = (id, status, payment_status, enrollment) => {
        axios.put(`http://localhost:8000/admin/enroll/${id}`, { status, payment_status })
            .then(() => {
                alert(`Enrollment status updated to ${status}`);
                setEnrollments((prevEnrollments) =>
                    prevEnrollments.map((enroll) =>
                        enroll._id === id ? { ...enroll, status, payment_status } : enroll
                    )
                );

                // Give time for UI to show the updated status first
                /* if (status === "approved") {
                     setTimeout(() => {
                         navigate(`/enroll/${enrollment.course_id}`);
                     }, 500);
                 }*/
            })
            .catch((error) => {
                console.error("Error updating enrollment:", error);
                alert("Error: " + error.message);
            });
    };

    const handleDeleteEnrollment = (id) => {
        axios.delete(`http://localhost:8000/admin/denroll/${id}`)
            .then(() => {
                alert("Enrollment request deleted successfully");
                setEnrollments((prevEnrollments) => prevEnrollments.filter(enroll => enroll._id !== id));
            })
            .catch((error) => {
                console.error("Error deleting enrollment:", error);
                alert("Error: " + error.message);
            });
    };

    if (loading) return <p>Loading enrollments...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div style={styles.pageContainer}>
            <div style={styles.contentBox}>
                <h1>Pending Enrollments</h1>

 

                <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <button style={styles.navButton} onClick={() => navigate("/add-course")}>
                        Add New Course
                    </button>
                    <button style={styles.navButton} onClick={() => navigate("/adminallcourse")}>
                        All Courses
                    </button>
                </div>


                {enrollments.length === 0 ? (
                    <p>No pending enrollments.</p>
                ) : (
                    <ul>
                        {enrollments.map((enrollment) => (
                            <li key={enrollment._id} style={styles.listItem}>
                                <p>Student ID: {enrollment.student_id}</p>
                                <p>Status: {enrollment.status}</p>
                                <p>Course: {enrollment.course_id}</p>

                                <button
                                    onClick={() => handleUpdateEnrollment(enrollment._id, "approved", "paid", enrollment)}
                                    style={styles.approveButton}
                                >
                                    Approve
                                </button>
                                <button
                                    onClick={() => handleUpdateEnrollment(enrollment._id, "denied", "unpaid", enrollment)}
                                    style={styles.denyButton}
                                >
                                    Deny
                                </button>
                                <button
                                    onClick={() => handleDeleteEnrollment(enrollment._id)}
                                    style={styles.deleteButton}
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );

};
const styles = {
    pageContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundImage: "url('/images/c.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: "20px"
    },    
  
    contentBox: {
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(74, 129, 239, 0.1)",
        width: "100%",
        maxWidth: "600px"
    },
    navButton: {
        padding: "10px 15px",
        marginRight: "10px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    },
    listItem: {
        backgroundColor: "#f1f1f1",
        padding: "15px",
        marginBottom: "15px",
        borderRadius: "8px"
    },
    approveButton: {
        backgroundColor: "transparent",
        color: "#007bff",
        padding: "5px 10px",
        border: "1px solid #007bff",
        borderRadius: "5px",
        marginRight: "10px",
        cursor: "pointer",
        transition: "background-color 0.3s, color 0.3s"
    },
    denyButton: {
        backgroundColor: "transparent",
        color: "#007bff",
        padding: "5px 10px",
        border: "1px solid #007bff",
        borderRadius: "5px",
        marginRight: "10px",
        cursor: "pointer",
        transition: "background-color 0.3s, color 0.3s"
    },
    deleteButton: {
        backgroundColor: "transparent",
        color: "#dc3545",
        padding: "5px 10px",
        border: "1px solid #dc3545",
        borderRadius: "5px",
        cursor: "pointer",
        transition: "background-color 0.3s, color 0.3s"
    }


};
