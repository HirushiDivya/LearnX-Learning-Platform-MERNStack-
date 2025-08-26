import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Switch() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); 
    const navigate = useNavigate(); 

    const handleSwitch = () => {
        const validCredentials = [
            { username: "SID123", password: "H@123", redirectTo: "/all-course" }, 
            { username: "Admin123", password: "H@123", redirectTo: "/aenroll" }
        ];

        const user = validCredentials.find(
            (cred) => cred.username === username && cred.password === password
        );

        if (user) {
            alert(`Successfully switched to user: ${username}`);
            setError(""); 
            navigate(user.redirectTo); 
        } else {
            setError("Invalid username or password."); 
        }
    };

    return (
        <div style={styles.container}>
            <h1>Switch User</h1>
            <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.input}
            />
            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
            />
            <button onClick={handleSwitch} style={styles.button}>Switch Me</button>

            {error && <p style={styles.error}>{error}</p>} {}
        </div>
    );
}

const styles = {
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "50vh",
        gap: "10px"
    },
    input: {
        padding: "10px",
        width: "250px",
        border: "1px solid #ccc",
        borderRadius: "5px"
    },
    button: {
        padding: "10px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    },
    error: {
        color: "red",
        fontWeight: "bold"
    }
};
