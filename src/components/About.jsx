import './About.css'

const values = [
  {
    icon: '✦',
    title: 'Precisão',
    description: 'Cada peça é impressa com altíssima resolução, garantindo detalhes que impressionam.',
  },
  {
    icon: '✦',
    title: 'Arte',
    description: 'Combinamos tecnologia de ponta com sensibilidade artística em cada criação.',
  },
  {
    icon: '✦',
    title: 'Personalização',
    description: 'Seu projeto, sua visão. Transformamos ideias em realidade tridimensional.',
  },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__container">
        <div className="about__text">
          <p className="about__eyebrow">Nossa história</p>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>
            Sobre a Galileu Arts
          </h2>
          <div className="section-divider" style={{ margin: '1rem 0 2rem' }} />
          <p className="about__description">
            Nascida da paixão pela arte e pela tecnologia, a <strong>Galileu Arts</strong> surgiu com um propósito claro:
            democratizar a criação de peças únicas e personalizadas através da impressão 3D.
          </p>
          <p className="about__description">
            Assim como Galileu desafiou os limites do conhecimento ao mirar seu telescópio para os céus,
            nós desafiamos os limites da criatividade — transformando arquivos digitais em objetos palpáveis,
            cheios de alma e significado.
          </p>
          <p className="about__description">
            De miniaturas de RPG a presentes personalizados, de peças decorativas a protótipos,
            cada projeto recebe nossa atenção total e o cuidado de quem faz arte com dedicação.
          </p>
          <a
            href="https://www.instagram.com/galileu_arts"
            target="_blank"
            rel="noopener noreferrer"
            className="about__cta"
          >
            Nos siga no Instagram →
          </a>
        </div>

        <div className="about__values">
          {values.map((v) => (
            <div key={v.title} className="about__value-card">
              <span className="about__value-icon">{v.icon}</span>
              <h3 className="about__value-title">{v.title}</h3>
              <p className="about__value-desc">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
