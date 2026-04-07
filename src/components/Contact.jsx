import StarField from './StarField'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <StarField count={60} />
      <div className="contact__glow" />

      <div className="contact__container">
        <p className="contact__eyebrow">Vamos criar juntos</p>
        <h2 className="section-title">Entre em Contato</h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          Tem um projeto em mente? Quer saber mais sobre nossos produtos?
          Fale conosco pelo WhatsApp ou Instagram e vamos transformar sua ideia em realidade.
        </p>

        <div className="contact__cards">
          <div className="contact__card contact__card--info contact__card--full">
            <div className="contact__card-icon">
              <InfoIcon />
            </div>
            <div className="contact__card-info">
              <h3>Como funciona?</h3>
              <p>Processo simples</p>
              <ol className="contact__steps">
                <li>Descreva sua ideia ou envie uma referência</li>
                <li>Receba um orçamento personalizado</li>
                <li>Aprovação e início da produção</li>
                <li>Entrega do produto finalizado</li>
              </ol>
            </div>
          </div>

          <a
            href="https://www.instagram.com/galileu_arts"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card contact__card--instagram"
          >
            <div className="contact__card-icon">
              <InstagramIcon />
            </div>
            <div className="contact__card-info">
              <h3>Instagram</h3>
              <p>@galileu_arts</p>
              <span>Veja nossos trabalhos e nos chame no Direct</span>
            </div>
            <div className="contact__card-arrow">→</div>
          </a>

          <div className="contact__card">
            <div className="contact__card-icon contact__card-icon--whatsapp">
              <WhatsAppIcon />
            </div>
            <div className="contact__card-info">
              <h3>WhatsApp</h3>
              <p>Fale diretamente conosco</p>
              <div className="contact__whatsapp-links">
                <a
                  href="https://wa.me/5581995727182"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__whatsapp-btn"
                >
                  <WhatsAppIcon size={16} />
                  (81) 99572-7182
                </a>
                <a
                  href="https://wa.me/5581995584159"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__whatsapp-btn"
                >
                  <WhatsAppIcon size={16} />
                  (81) 99558-4159
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact__guarantee">
          <span className="contact__guarantee-icon">✦</span>
          <p>Trabalhamos com <strong>PLA</strong> e <strong>PETG</strong> de alta qualidade.
            Cada peça é revisada antes da entrega para garantir sua satisfação.</p>
        </div>
      </div>
    </section>
  )
}

function InstagramIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

function WhatsAppIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="8.5" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="12" x2="12" y2="16" strokeLinecap="round" />
    </svg>
  )
}
