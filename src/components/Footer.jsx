import logoGalileu from '../assets/logo-galileu.svg'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">
            <img src={logoGalileu} alt="Galileu Arts" className="footer__logo-img" />
            <span className="footer__brand-name">Galileu Arts</span>
          </div>
          <p className="footer__tagline">
            Arte que transcende dimensões.<br />
            Impressão 3D com alma e precisão.
          </p>
          <a
            href="https://www.instagram.com/galileu_arts"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__instagram"
          >
            <InstagramIcon />
            @galileu_arts
          </a>
        </div>

        <div className="footer__nav">
          <h4>Navegação</h4>
          <ul>
            <li><button onClick={() => scrollTo('hero')}>Início</button></li>
            <li><button onClick={() => scrollTo('about')}>Sobre Nós</button></li>
            <li><button onClick={() => scrollTo('catalog')}>Catálogo</button></li>
            <li><button onClick={() => scrollTo('contact')}>Contato</button></li>
          </ul>
        </div>

        <div className="footer__nav">
          <h4>Categorias</h4>
          <ul>
            <li><button onClick={() => scrollTo('catalog')}>Miniaturas</button></li>
            <li><button onClick={() => scrollTo('catalog')}>Decoração</button></li>
            <li><button onClick={() => scrollTo('catalog')}>Personalizado</button></li>
            <li><button onClick={() => scrollTo('catalog')}>RPG & Games</button></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {year} Galileu Arts. Todos os direitos reservados.</p>
        <p className="footer__made">Feito com paixão e precisão ✦</p>
      </div>
    </footer>
  )
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
