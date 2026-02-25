// services/api.js
// Simulación de llamadas a API — reemplazar con fetch() real en producción

const PRODUCTS = [
  { id: '1', name: 'Teclado mecánico', price: 85, category: 'Periféricos', emoji: '⌨️' },
  { id: '2', name: 'Mouse inalámbrico', price: 45, category: 'Periféricos', emoji: '🖱️' },
  { id: '3', name: 'Monitor 24"', price: 220, category: 'Pantallas', emoji: '🖥️' },
  { id: '4', name: 'Webcam HD', price: 60, category: 'Accesorios', emoji: '📷' },
  { id: '5', name: 'Auriculares USB', price: 35, category: 'Audio', emoji: '🎧' },
];

const ORDERS = [
  { id: 'ORD-001', product: 'Teclado mecánico', date: '2025-02-20', status: 'Entregado', total: 85, emoji: '✅' },
  { id: 'ORD-002', product: 'Mouse inalámbrico', date: '2025-02-18', status: 'Pendiente', total: 45, emoji: '⏳' },
  { id: 'ORD-003', product: 'Monitor 24"', date: '2025-02-10', status: 'Entregado', total: 220, emoji: '✅' },
];

// Simula latencia de red (1.2 segundos)
const delay = (ms = 1200) => new Promise(resolve => setTimeout(resolve, ms));

// ─── Productos ───────────────────────────────────────────────
export const fetchProducts = async (scenario = 'success') => {
  await delay();
  if (scenario === 'error') throw new Error('No se pudo conectar. Verifica tu conexión.');
  if (scenario === 'empty') return [];
  return PRODUCTS;
};

// ─── Pedidos ─────────────────────────────────────────────────
export const fetchOrders = async (scenario = 'success', filter = 'Todos') => {
  await delay();
  if (scenario === 'error') throw new Error('El servidor no respondió. Intenta más tarde.');
  if (scenario === 'empty') return [];

  // Filtrado simulado
  if (filter === 'Todos') return ORDERS;
  return ORDERS.filter(o => o.status === filter);
};
