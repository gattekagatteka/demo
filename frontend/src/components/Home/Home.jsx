import React from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
    const handleContactClick = () => {
        navigate('/contact');
    };

    return (
        <div>
            <div
                className="info"
                style={{ display: "flex", justifyContent: "center", marginTop: "200px" }}
            >
                <h1 style={{ color: "#3498db" }}>Протестриуй и купи авто у нас! (можешь просто купить без теста, мы не против)</h1>
            </div>
            <div
                className="btn-container"
                style={{ display: "flex", justifyContent: "center", marginTop: "60px" }}
            >
                <button onClick={handleContactClick} className="cta-button">
                    ОСТАВИТЬ ЗАЯВКУ
                </button>
            </div>
        </div>
    );
}

export { Home };