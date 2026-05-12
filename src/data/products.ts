export interface Product {
  id: number
  name: string
  region: string
  year: number
  price: number
  badge: string | null
  stars: number
  color: string
}

export interface CartItem extends Product {
  qty: number
}

export const products: Product[] = [
  { id: 1, name: "Gran Reserva Malbec", region: "Mendoza, Argentina", year: 2020, price: 189.90, badge: "Mais Vendido", stars: 5, color: "#4A1020" },
  { id: 2, name: "Chablis Premier Cru", region: "Borgonha, França", year: 2021, price: 310.00, badge: "Importado", stars: 5, color: "#2C4A1A" },
  { id: 3, name: "Bairrada Reserva", region: "Bairrada, Portugal", year: 2019, price: 124.50, badge: null, stars: 4, color: "#3D1A3A" },
  { id: 4, name: "Primitivo di Manduria", region: "Puglia, Itália", year: 2020, price: 167.00, badge: "Novidade", stars: 5, color: "#4A2010" },
  { id: 5, name: "Carménère Gran Res.", region: "Valle Central, Chile", year: 2021, price: 98.00, badge: null, stars: 4, color: "#1A2A4A" },
  { id: 6, name: "Riesling Spätlese", region: "Mosel, Alemanha", year: 2022, price: 225.00, badge: "Premiado", stars: 5, color: "#2A3A1A" },
]
