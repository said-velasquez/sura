// Nombres automáticos de las zonas al enviarlas (Potrero 1, Carretera 1 y Ruta a Potrero 1).
export function nombresDeLasZonas(bloqueos: number) {
  const nombres = ['Potrero 1', ...Array.from({ length: bloqueos }, (_, i) => `Carretera ${i + 1}`), 'Ruta a Potrero 1']
  return `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}`
}
