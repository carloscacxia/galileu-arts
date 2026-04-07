import { useState } from 'react'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import { products, categories } from '../utils/loadProducts'
import './Catalog.css'

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filtered = activeCategory === 'Todos'
    ? products
    : products.filter((p) => p.category === activeCategory)

  return (
    <section id="catalog" className="catalog">
      <div className="catalog__container">
        <p className="catalog__eyebrow">O que criamos</p>
        <h2 className="section-title">Catálogo de Produtos</h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          Cada peça é produzida com cuidado artesanal e tecnologia de impressão 3D de alta precisão.
          Explore nossas categorias e inspire-se.
        </p>

        <div className="catalog__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`catalog__filter ${activeCategory === cat ? 'catalog__filter--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="catalog__grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onOpen={() => setSelectedProduct(product)} />
          ))}
        </div>

        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}

        <div className="catalog__cta">
          <p>Não encontrou o que procura?</p>
          <a
            href="https://www.instagram.com/galileu_arts"
            target="_blank"
            rel="noopener noreferrer"
            className="catalog__cta-btn"
          >
            Solicite um projeto personalizado
          </a>
        </div>
      </div>
    </section>
  )
}
