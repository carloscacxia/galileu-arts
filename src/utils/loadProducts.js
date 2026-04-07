// Lê automaticamente todos os produto.md e imagens das pastas de produtos.
// Para adicionar um novo produto: crie uma pasta em src/assets/products/ com um produto.md dentro.

const rawFiles = import.meta.glob(
  '../assets/products/**/produto.md',
  { query: '?raw', import: 'default', eager: true }
)

const imageFiles = import.meta.glob(
  '../assets/products/**/*.{jpg,jpeg,png,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true }
)

// Agrupa imagens por pasta de produto
const imagesByFolder = {}
for (const [path, mod] of Object.entries(imageFiles)) {
  const parts = path.split('/')
  const folder = parts[parts.length - 2]
  const filename = parts[parts.length - 1]
  if (!imagesByFolder[folder]) imagesByFolder[folder] = []
  imagesByFolder[folder].push({ filename, url: mod.default })
}

// Retorna a imagem de capa: prefere 'principal.*', senão a primeira da pasta
function getThumbnail(folder) {
  const images = imagesByFolder[folder] || []
  const principal = images.find(img => img.filename.toLowerCase().startsWith('principal.'))
  return (principal || images[0])?.url ?? null
}

// Retorna todas as imagens da pasta
function getImages(folder) {
  return (imagesByFolder[folder] || []).map(img => img.url)
}

// Parser simples de frontmatter YAML
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: raw.trim() }

  const data = {}
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) continue
    const key = line.slice(0, colonIdx).trim()
    const value = line.slice(colonIdx + 1).trim()
    if (key) data[key] = value
  }

  return { data, content: match[2].trim() }
}

// Constrói a lista de produtos a partir dos arquivos encontrados
export const products = Object.entries(rawFiles).map(([path, raw]) => {
  const parts = path.split('/')
  const folder = parts[parts.length - 2]
  const { data, content } = parseFrontmatter(raw)

  return {
    id: folder,
    folder,
    name: data.name || folder,
    category: data.category || 'Geral',
    description: content,
    price: data.price || '',
    tags: data.tags ? data.tags.split(',').map(t => t.trim()) : [],
    color: data.color || '#2D1066',
    thumbnail: getThumbnail(folder),
    images: getImages(folder),
  }
})

// Categorias únicas extraídas dos produtos, sempre com "Todos" na frente
export const categories = [
  'Todos',
  ...new Set(products.map(p => p.category)),
]
