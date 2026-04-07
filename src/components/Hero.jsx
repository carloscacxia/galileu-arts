import StarField from './StarField'
import logoGalileu from '../assets/logo-galileu.svg'
import './Hero.css'

export default function Hero() {
  const handleCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <StarField count={150} />

      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />

      <div className="hero__content">
        <div className="hero__logo-wrap">
          <img src={logoGalileu} alt="Galileu Arts" className="hero__logo-img" />
          <div className="hero__logo-ring" />
        </div>

        <p className="hero__eyebrow">Arte que transcende dimensões</p>

        <h1 className="hero__title">
          Galileu <span className="hero__title--gold">Arts</span>
        </h1>

        <p className="hero__tagline">
          Transformamos ideias em peças únicas através da impressão 3D.
          <br />
          Miniaturas, decorações e criações personalizadas com precisão artesanal.
        </p>

        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary" onClick={handleCatalog}>
            Ver Catálogo
          </button>
          <button className="hero__btn hero__btn--secondary" onClick={handleContact}>
            Fazer Pedido
          </button>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">+500</span>
            <span className="hero__stat-label">Peças criadas</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">100%</span>
            <span className="hero__stat-label">Personalizado</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">Alta</span>
            <span className="hero__stat-label">Qualidade</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <span />
      </div>
    </section>
  )
}
