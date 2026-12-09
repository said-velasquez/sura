// 1.5 Pin de última posición - SCRUM-89
// Figma (página App, fila "Flujo 2 - Alerta de fuga"):
//   1.5 Pin de última posición (101:2079)
// "Ya lo encontré" cierra la alerta; "Volver" regresa con la alerta todavía abierta.
// 1.0 con la alerta resuelta está en 1-0-MapaInicio.tsx.
import PantallaVacia from '../../../app/PantallaVacia'
import { useSura } from '../../../estado/useSura'

export default function PinUltimaPosicion() {
  const resolverAlerta = useSura((s) => s.resolverAlerta)

  return (
    <PantallaVacia
      numero="1.5"
      nombre="Pin de última posición"
      sobreElMapa
      botones={[
        {
          texto: 'Ya lo encontré',
          a: '/mapa?estado=alerta-resuelta',
          alPulsar: resolverAlerta,
        },
        { texto: 'Volver', tipo: 'Texto', atras: true },
      ]}
    />
  )
}
