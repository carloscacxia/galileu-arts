import { useState, useEffect, useCallback } from 'react'
import './ProductModal.css'

export default function ProductModal({ product, onClose }) {
  const [current, setCurrent] = useState(0)
  const images = product.images ?? []

  const prev = useCallback(() => {
    setCurrent(i => (i - 1 + images.length) % images.length)
  }, [images.length])

  const next = useCallback(() => {
    setCurrent(i => (i + 1) % images.length)
  }, [images.length])

  // Fecha com Escape, navega com setas
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  // Trava o scroll do body enquanto o modal está aberto
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={e => e.stopPropagation()}>

        <button className="modal__close" onClick={onClose} aria-label="Fechar">✕</button>

        {/* Carrossel */}
        <div className="modal__carousel">
          {images.length > 0 ? (
            <>
              <div className="modal__slides">
                {images.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${product.name} - foto ${i + 1}`}
                    className={`modal__slide ${i === current ? 'modal__slide--active' : ''}`}
                  />
                ))}
              </div>

              {images.length > 1 && (
                <>
                  <button className="modal__nav modal__nav--prev" onClick={prev} aria-label="Anterior">‹</button>
                  <button className="modal__nav modal__nav--next" onClick={next} aria-label="Próxima">›</button>

                  <div className="modal__dots">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        className={`modal__dot ${i === current ? 'modal__dot--active' : ''}`}
                        onClick={() => setCurrent(i)}
                        aria-label={`Foto ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="modal__no-image">Sem imagens</div>
          )}
        </div>

        {/* Informações */}
        <div className="modal__info">
          <span className="modal__category">{product.category}</span>
          <h2 className="modal__name">{product.name}</h2>
          <p className="modal__description">{product.description}</p>

          <div className="modal__tags">
            {product.tags.map(tag => (
              <span key={tag} className="modal__tag">{tag}</span>
            ))}
          </div>

          <div className="modal__price">{product.price}</div>

          <div className="modal__actions">
            <a
              href={`https://wa.me/5581995727182?text=Olá! Tenho interesse no produto: ${encodeURIComponent(product.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="modal__btn modal__btn--whatsapp"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
            <a
              href="https://www.instagram.com/galileu_arts"
              target="_blank"
              rel="noopener noreferrer"
              className="modal__btn modal__btn--instagram"
            >
              <InstagramIcon /> Instagram
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
