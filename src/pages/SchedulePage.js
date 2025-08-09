import React from "react";
import "./Pages.css"; // Общие стили для страниц

function SchedulePage() {
  const schedule = [
    { day: "Понедельник", time: "10:00", activity: "Йога", trainer: "Анна" },
    {
      day: "Понедельник",
      time: "18:00",
      activity: "Силовая тренировка",
      trainer: "Дмитрий",
    },
    { day: "Вторник", time: "09:00", activity: "Пилатес", trainer: "Елена" },
    { day: "Среда", time: "19:00", activity: "Кардио-класс", trainer: "Мария" },
    {
      day: "Четверг",
      time: "11:00",
      activity: "Функциональный тренинг",
      trainer: "Сергей",
    },
    { day: "Пятница", time: "17:00", activity: "Зумба", trainer: "Ольга" },
  ];

  return (
    <div className="page-container">
      <h2>Расписание тренировок</h2>
      {schedule.length > 0 ? (
        <table className="schedule-table">
          <thead>
            <tr>
              <th>День</th>
              <th>Время</th>
              <th>Активность</th>
              <th>Тренер</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item, index) => (
              <tr key={index}>
                <td>{item.day}</td>
                <td>{item.time}</td>
                <td>{item.activity}</td>
                <td>{item.trainer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Расписание временно недоступно.</p>
      )}
      <p>Записывайтесь на любимые тренировки заранее!</p>
    </div>
  );
}

export default SchedulePage;
