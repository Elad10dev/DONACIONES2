// pages/index.js
import { useState, useEffect } from 'react';
import DonationForm from '../components/DonationForm';

export default function Home() {
  const [selectedAmount, setSelectedAmount] = useState(25);
  // Estado para la meta y lo recaudado (simulado)
  const [totalRaised, setTotalRaised] = useState(89450);
  const goalAmount = 150000; // Meta de $150,000
  const progressPercentage = Math.min((totalRaised / goalAmount) * 100, 100);

  // Simular actualización de estadísticas
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalRaised(prev => Math.min(prev + Math.floor(Math.random() * 150), goalAmount));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const fixedAmounts = [10, 25, 50, 100];

  return (
    <div className="container">
      {/* Barra de progreso y meta */}
      <section className="progress-section">
        <div className="goal-container">
          <span className="goal-label">Recaudado de la meta de ${goalAmount.toLocaleString()}</span>
          <span className="goal-amount">${totalRaised.toLocaleString()}</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }}></div>
        </div>
        <p className="progress-people">¡Únete a los 1,254 donantes que ya han ayudado!</p>
      </section>

      {/* Hero con impacto visual y mensaje claro */}
      <div className="hero">
        <div className="hero-overlay">
          <span className="hero-badge">URGENTE</span>
          <h1>Ayuda a las víctimas del terremoto en Venezuela</h1>
          <p>Tu donación proporciona alimentos, agua y medicinas a quienes más lo necesitan.</p>
          <div className="hero-stats">
            <span>❤️ 1,254 donantes</span>
            <span>🏥 15 organizaciones aliadas</span>
          </div>
        </div>
      </div>

      {/* Sección principal: Donación */}
      <div className="donation-section">
        <h2>Elige tu aporte</h2>
        <div className="amount-selector">
          {fixedAmounts.map((amt) => (
            <button
              key={amt}
              className={selectedAmount === amt ? 'active' : ''}
              onClick={() => setSelectedAmount(amt)}
            >
              ${amt}
            </button>
          ))}
          <div className="custom-amount">
            <input
              type="number"
              min="1"
              placeholder="Otro monto"
              onChange={(e) => setSelectedAmount(Number(e.target.value) || 25)}
            />
          </div>
        </div>
        <DonationForm amount={selectedAmount} />
        <p className="secure-badge">🔒 Pago 100% seguro con Stripe</p>
      </div>

      {/* Testimonio para generar confianza */}
      <section className="testimonial-section">
        <blockquote>
          “Gracias a esta campaña, mi familia recibió ayuda médica y comida. No tengo palabras para agradecer.”
        </blockquote>
        <cite>— María, afectada en Caracas</cite>
      </section>

      {/* Sección de "Cómo ayudas" con iconos */}
      <section className="impact-detail-section">
        <h2>¿Cómo ayuda tu donación?</h2>
        <div className="impact-grid">
          <div className="impact-item">
            <span className="impact-icon">🍲</span>
            <h3>Alimentos</h3>
            <p>Compra de kits de comida para familias damnificadas.</p>
          </div>
          <div className="impact-item">
            <span className="impact-icon">💧</span>
            <h3>Agua Potable</h3>
            <p>Distribución de agua y suministros de higiene.</p>
          </div>
          <div className="impact-item">
            <span className="impact-icon">🏥</span>
            <h3>Medicinas</h3>
            <p>Suministro de medicamentos y atención médica básica.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 - Empresa Solidaria · Hecho con ❤️ para Venezuela</p>
      </footer>
    </div>
  );
}