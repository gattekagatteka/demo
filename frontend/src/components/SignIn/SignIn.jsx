import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function SignIn() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ login: "", password: "" });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
    setAuthError("");
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.login) newErrors.login = "Обязательное поле";
    if (!formData.password) newErrors.password = "Обязательное поле";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка входа");
      alert("Вход выполнен успешно!");
      navigate("/home");
    } catch (err) {
      setAuthError(err.message);
    }
  };

  return (
    <div className="application-form-container">
      <div className="application-form">
        <h1>Войти</h1>
        <form onSubmit={handleSubmit}>
          {["login","password"].map(field => (
            <div className="form-group" key={field}>
              <label>{field === "password" ? "Пароль *" : "Логин *"}</label>
              <input
                type={field === "password" ? "password" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className={errors[field] ? "error" : ""}
              />
              {errors[field] && <span className="error-text">{errors[field]}</span>}
            </div>
          ))}
          {authError && <div className="auth-error">{authError}</div>}
          <div className="form-actions">
            <button type="submit" className="submit-button">Войти</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
