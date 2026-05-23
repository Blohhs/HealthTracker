import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [assessments, setAssessments] = useState([]);

  const [isChartOpen, setIsChartOpen] = useState(false);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [isNewRecordOpen, setIsNewRecordOpen] = useState(false);

  const [newRecordText, setNewRecordText] = useState('');
  const [answers, setAnswers] = useState({ mood: 3, energy: 3, physical: 3 });

  const handleCreateRecord = (e) => {
    e.preventDefault();
    if (!newRecordText.trim()) return;

    const newId = records.length + 1;
    const newRec = {
      id: newId,
      title: `Запись ${newId}`,
      date: new Date().toLocaleString('ru-RU', { hour12: false }).slice(0, -3),
      text: newRecordText
    };

    const updatedRecords = [newRec, ...records];
    setRecords(updatedRecords);
    setSelectedRecord(newRec);
    setNewRecordText('');
    setIsNewRecordOpen(false);
  };

  const handleSaveAssessment = () => {
    const newAssessment = {
      date: new Date().toLocaleDateString('ru-RU'),
      ...answers
    };
    setAssessments([newAssessment, ...assessments]);
    alert('Ваше состояние успешно оценено!');
    setIsAssessmentOpen(false);
  };

  return (
    <div className="dashboard-layout">
      
      <aside className="dash-sidebar">
        <div className="profile-block">
          <div className="profile-avatar">
            <span className="star-icon">★</span>
          </div>
          <div className="profile-name">ИМЯ</div>
        </div>

        <div className="records-menu">
          {records.length === 0 ? (
            <p className="no-records-msg">У вас пока нет записей</p>
          ) : (
            records.map((rec) => (
              <button
                key={rec.id}
                className={`record-menu-btn ${selectedRecord && selectedRecord.id === rec.id ? 'active' : ''}`}
                onClick={() => setSelectedRecord(rec)}
              >
                {rec.title}
              </button>
            ))
          )}
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-line"></div>
          <button className="create-record-btn" onClick={() => setIsNewRecordOpen(true)}>
            Сделать запись
          </button>
          <button className="exit-link-btn" onClick={() => navigate('/')}>Выйти на главную</button>
        </div>
      </aside>

      <section className="dash-content">
        <div className="detail-card">
          <div className="detail-card-header">
            <div className="dot-indicator"></div>
          </div>
          <div className="detail-card-body">
            {selectedRecord ? (
              <>
                <p className="detail-text">{selectedRecord.text}</p>
                <div className="detail-date">{selectedRecord.date}</div>
              </>
            ) : (
              <>
                <p className="detail-text empty-paper">
                  Здесь будет подробное описание состояния пользователя. Нажмите «Сделать запись» слева.
                </p>
                <div className="detail-date">Дата и время</div>
              </>
            )}
          </div>
        </div>
      </section>

      <aside className="dash-actions">
        <button className="action-btn" onClick={() => setIsAssessmentOpen(true)}>
          Оценить состояние
        </button>
        <button className="action-btn" onClick={() => setIsChartOpen(true)}>
          Показать график
        </button>
      </aside>

      {isChartOpen && (
        <div className="modal-overlay" onClick={() => setIsChartOpen(false)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <h3>Статистика здоровья за месяц</h3>
            <div className="modal-line"></div>
            
            {assessments.length === 0 ? (
              <p className="no-chart-data">Недостаточно данных. Сначала оцените состояние несколько раз!</p>
            ) : (
              <div className="chart-visual">
                {assessments.slice(0, 5).reverse().map((asm, i) => {
                  const avgScore = (asm.mood + asm.energy + asm.physical) / 3;
                  const heightPercent = (avgScore / 5) * 100;
                  return (
                    <div 
                      key={i} 
                      className="chart-bar" 
                      style={{ height: `${heightPercent}%` }} 
                      data-label={asm.date}
                    ></div>
                  );
                })}
              </div>
            )}
            
            <button className="close-modal-btn" onClick={() => setIsChartOpen(false)}>Закрыть</button>
          </div>
        </div>
      )}

      {isAssessmentOpen && (
        <div className="modal-overlay" onClick={() => setIsAssessmentOpen(false)}>
          <div className="modal-window assessment-window" onClick={(e) => e.stopPropagation()}>
            <h3>Оценка самочувствия</h3>
            <div className="modal-line"></div>
            
            <div className="question-group">
              <label>1. Как вы оцениваете свое настроение? (1 — ужасное, 5 — отличное)</label>
              <div className="options-row-nums">
                {[1, 2, 3, 4, 5].map(num => (
                  <button 
                    key={num} 
                    className={`num-opt-btn ${answers.mood === num ? 'selected' : ''}`}
                    onClick={() => setAnswers({...answers, mood: num})}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="question-group">
              <label>2. Оцените уровень вашей энергии и сил: (1 — истощение, 5 — полны энергии)</label>
              <div className="options-row-nums">
                {[1, 2, 3, 4, 5].map(num => (
                  <button 
                    key={num} 
                    className={`num-opt-btn ${answers.energy === num ? 'selected' : ''}`}
                    onClick={() => setAnswers({...answers, energy: num})}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="question-group">
              <label>3. Оцените физическое самочувствие: (1 — сильный дискомфорт/боли, 5 — ничего не болит)</label>
              <div className="options-row-nums">
                {[1, 2, 3, 4, 5].map(num => (
                  <button 
                    key={num} 
                    className={`num-opt-btn ${answers.physical === num ? 'selected' : ''}`}
                    onClick={() => setAnswers({...answers, physical: num})}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <button className="submit-assessment-btn" onClick={handleSaveAssessment}>
              Сохранить ответы
            </button>
          </div>
        </div>
      )}

      {isNewRecordOpen && (
        <div className="modal-overlay" onClick={() => setIsNewRecordOpen(false)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <h3>Новая запись</h3>
            <div className="modal-line"></div>
            <form onSubmit={handleCreateRecord}>
              <textarea 
                className="modal-textarea"
                placeholder="Опишите ваше самочувствие, жалобы или симптомы..."
                value={newRecordText}
                onChange={(e) => setNewRecordText(e.target.value)}
                required
              />
              <button type="submit" className="submit-assessment-btn">Добавить запись</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;