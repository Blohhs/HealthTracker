import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div>
      <div className="header-bg">
        <header className="header-content">
          <div className="logo">Дневник здоровья</div>
          <div className="auth-buttons">
            <Link to="/auth"><button>Войти</button></Link>
            <button style={{margin: '0px 8px', color: '#386953', background: 'none', border: 'none', fontSize: '18px'}}>|</button>
            <Link to="/auth"><button>Зарегистрироваться</button></Link>
          </div>
        </header>
      </div>

      <div className="main-content">
        <main className="main-grid">
          
          <div className="main-card">
            <h3>Отслеживание</h3>
            <div className="card-line"></div>
            <p>
              Ежедневно фиксируй своё самочувствие и симптомы. Не упускай даже небольшие изменения.
            </p>
          </div>

          <div className="main-card">
            <h3>Аналитика</h3>
            <div className="card-line"></div>
            <p>
              Строй график самочувствия за месяц. Наблюдай свою динамику и понимай, когда стало лучше или хуже.
            </p>
          </div>

          <div className="main-card">
            <h3>Забота</h3>
            <div className="card-line"></div>
            <p>
              Создавай профили детей и следи за их состоянием. Ребёнок пишет – ты видишь.
            </p>
          </div>

          <div className="main-card">
            <h3>Рекомендации</h3>
            <div className="card-line"></div>
            <p>
              Получай простые советы по улучшению здоровья на основе твоих оценок.
            </p>
          </div>

        </main>
      </div>
    </div>
  );
}

export default Home;