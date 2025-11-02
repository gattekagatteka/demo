import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    login: "",
    password: "",
    fullName: "",
    phone: "",
    email: ""
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
    setServerError("");
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.login) newErrors.login = "Обязательное поле";
    if (!formData.password || formData.password.length < 6) newErrors.password = "Пароль минимум 6 символов";
    if (!formData.fullName) newErrors.fullName = "Обязательное поле";
    if (!formData.phone) newErrors.phone = "Обязательное поле";
    if (!formData.email) newErrors.email = "Обязательное поле";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка регистрации");
      alert("Регистрация успешна!");
      navigate("/signin");
    } catch (err) {
      setServerError(err.message);
    }
  };

  return (
    <div className="application-form-container">
      <div className="application-form">
        <h1>Регистрация</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин *</label>
            <input
              type="text"
              name="login"
              value={formData.login}
              onChange={handleChange}
              className={errors.login ? "error" : ""}
              placeholder="Придумайте логин"
            />
            {errors.login && <span className="error-text">{errors.login}</span>}
          </div>

          <div className="form-group">
            <label>Пароль *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "error" : ""}
              placeholder="Минимум 6 символов"
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label>ФИО *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={errors.fullName ? "error" : ""}
              placeholder="Иванов Иван Иванович"
            />
            {errors.fullName && <span className="error-text">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label>Телефон *</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? "error" : ""}
              placeholder="+7(XXX)-XXX-XX-XX"
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
              placeholder="example@mail.ru"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {serverError && <div className="auth-error">{serverError}</div>}

          <div className="form-actions">
            <button type="submit" className="submit-button">Зарегистрироваться</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
