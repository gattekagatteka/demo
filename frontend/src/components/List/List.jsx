import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./style.css";

function List() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const mockApplications = [
    {
      id: 1,
      fullName: "Иванов Иван Иванович",
      carBrand: "Toyota",
      carModel: "Camry",
      preferredDate: "2024-01-15",
      preferredTime: "14:00",
      status: "pending",
      createdAt: "2024-01-10"
    },
    {
      id: 2,
      fullName: "Петров Петр Петрович",
      carBrand: "BMW",
      carModel: "X5",
      preferredDate: "2024-01-16",
      preferredTime: "11:30",
      status: "approved",
      createdAt: "2024-01-09"
    },
    {
      id: 3,
      fullName: "Сидорова Анна Сергеевна",
      carBrand: "Mercedes",
      carModel: "E-Class",
      preferredDate: "2024-01-18",
      preferredTime: "16:45",
      status: "rejected",
      createdAt: "2024-01-08"
    }
  ];

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // Используем заглушку
        setTimeout(() => {
          setApplications(mockApplications);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError("Ошибка при загрузке заявок");
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'На рассмотрении';
      case 'approved': return 'Одобрена';
      case 'rejected': return 'Отклонена';
      default: return status;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      default: return '';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  return (
    <div className="list-container">
      {/* Заголовок и кнопка отображаются сразу */}
      <div className="list-header">
        <h1>Мои заявки на тест-драйв</h1>
        <Link to="/contact" className="new-application-btn">
          Оставить заявку
        </Link>
      </div>

      {/* Контент загружается отдельно */}
      {loading ? (
        <div className="loading">Загрузка заявок...</div>
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <h2>У вас пока нет заявок</h2>
          <p>Оставьте первую заявку на тест-драйв</p>
        </div>
      ) : (
        <div className="applications-list">
          <div className="applications-grid">
            {applications.map((application) => (
              <div key={application.id} className="application-card">
                <div className="application-header">
                  <h3>Заявка #{application.id}</h3>
                  <span className={`status ${getStatusClass(application.status)}`}>
                    {getStatusText(application.status)}
                  </span>
                </div>
                
                <div className="application-body">
                  <div className="application-info">
                    <div className="info-row">
                      <span className="label">ФИО:</span>
                      <span className="value">{application.fullName}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Автомобиль:</span>
                      <span className="value">{application.carBrand} {application.carModel}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Дата и время:</span>
                      <span className="value">
                        {formatDate(application.preferredDate)} в {application.preferredTime}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="label">Создана:</span>
                      <span className="value">{formatDate(application.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default List;