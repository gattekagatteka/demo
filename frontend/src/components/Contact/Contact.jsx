import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
    licenseSeries: "",
    licenseNumber: "",
    licenseIssueDate: "",
    carBrand: "",
    carModel: "",
    paymentType: "",
    agreement: false
  });
  const [errors, setErrors] = useState({});
  const [cars, setCars] = useState({});

  const labels = {
    fullName: "ФИО",
    address: "Адрес",
    phone: "Телефон",
    email: "Email"
  };

  useEffect(() => {
    fetch("http://localhost:5000/cars")
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.error("Ошибка загрузки машин:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }

    if (name === 'carBrand') {
      setFormData(prev => ({ ...prev, carModel: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "fullName", "address", "phone", "email", "preferredDate", "preferredTime",
      "licenseSeries", "licenseNumber", "licenseIssueDate", "carBrand", "carModel", "paymentType"
    ];

    requiredFields.forEach(f => {
      if (!formData[f]) newErrors[f] = "Обязательное поле";
    });

    if (!formData.agreement) newErrors.agreement = "Необходимо подтверждение";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Данные заявки:", formData);
      alert("Заявка успешно отправлена!");
      navigate("/home");
    }
  };

  return (
    <div className="application-form-container">
      <div className="application-form">
        <h1>Записаться на тест-драйв</h1>
        <form onSubmit={handleSubmit}>

          <div className="form-section">
            <h2>Контактные данные</h2>
            {["fullName", "address", "phone", "email"].map(field => (
              <div className="form-group" key={field}>
                <label>{labels[field]} *</label>
                <input
                  type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className={errors[field] ? "error" : ""}
                />
                {errors[field] && <span className="error-text">{errors[field]}</span>}
              </div>
            ))}
          </div>

          <div className="form-section">
            <h2>Дата и время тест-драйва</h2>
            {["preferredDate", "preferredTime"].map(field => (
              <div className="form-group" key={field}>
                <label>{field === "preferredDate" ? "Желаемая дата" : "Желаемое время"} *</label>
                <input
                  type={field === "preferredDate" ? "date" : "time"}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className={errors[field] ? "error" : ""}
                />
                {errors[field] && <span className="error-text">{errors[field]}</span>}
              </div>
            ))}
          </div>

          <div className="form-section">
            <h2>Водительское удостоверение</h2>
            {["licenseSeries", "licenseNumber", "licenseIssueDate"].map(field => (
              <div className="form-group" key={field}>
                <label>{field === "licenseIssueDate" ? "Дата выдачи" : field === "licenseSeries" ? "Серия" : "Номер"} *</label>
                <input
                  type={field === "licenseIssueDate" ? "date" : "text"}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className={errors[field] ? "error" : ""}
                />
                {errors[field] && <span className="error-text">{errors[field]}</span>}
              </div>
            ))}
          </div>

          <div className="form-section">
            <h2>Выбор автомобиля</h2>
            <div className="form-group">
              <label>Марка *</label>
              <select
                name="carBrand"
                value={formData.carBrand}
                onChange={handleChange}
                className={errors.carBrand ? "error" : ""}
              >
                <option value="">Выберите марку</option>
                {Object.keys(cars).map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
              {errors.carBrand && <span className="error-text">{errors.carBrand}</span>}
            </div>

            <div className="form-group">
              <label>Модель *</label>
              <select
                name="carModel"
                value={formData.carModel}
                onChange={handleChange}
                disabled={!formData.carBrand}
                className={errors.carModel ? "error" : ""}
              >
                <option value="">Выберите модель</option>
                {formData.carBrand && cars[formData.carBrand]?.map(model => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
              {errors.carModel && <span className="error-text">{errors.carModel}</span>}
            </div>
          </div>

          <div className="form-section">
            <h2>Способ оплаты</h2>
            {["cash", "card"].map(type => (
              <label className="radio-label" key={type}>
                <input
                  type="radio"
                  name="paymentType"
                  value={type}
                  checked={formData.paymentType === type}
                  onChange={handleChange}
                />
                <span className="radio-custom"></span>
                {type === "cash" ? "Наличные" : "Банковская карта"}
              </label>
            ))}
            {errors.paymentType && <span className="error-text">{errors.paymentType}</span>}
          </div>

          <div className="form-section agreement-section">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="agreement"
                checked={formData.agreement}
                onChange={handleChange}
              />
              <span className="checkbox-custom"></span>
              Я понимаю, что несу ответственность, и если меня обманут на деньги, то я не стану предпринимать каких-либо действий *
            </label>
            {errors.agreement && <span className="error-text">{errors.agreement}</span>}
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-button">Отправить заявку</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;
