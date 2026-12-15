// 1.4.2 Modal: Sincronización completada - SCRUM-87
// Figma (página App, fila "Flujo 1 - Enviar la ruta a los collares de los líderes"):
//   1.4.2 Modal: Sincronización completada (101:1135)
// Dice los nombres automáticos con los que se guardan las zonas. "Aceptar" vuelve a 1.0 con las
// zonas activas (borde continuo) y "Ver en Zonas" abre la pestaña Zonas. Con "Nuevo potrero", el
// potrero y su ruta llevan el número siguiente (SCRUM-216).
import { useNavigate } from 'react-router'
import Modal from '../../../componentes/Modal'
import { useSura } from '../../../estado/useSura'
import { enumerar, nombrarZonas } from '../../../estado/zonas'

export default function SincronizacionCompletada() {
  const navegar = useNavigate()
  const previas = useSura((s) => s.zonasPorLote[s.loteActivoId])
  const borrador = useSura((s) => s.borrador)
  const nuevoPotrero = useSura((s) => s.nuevoPotrero)
  const nombres = nombrarZonas(previas, borrador, nuevoPotrero)
  const enviarBorrador = useSura((s) => s.enviarBorrador)
  const terminar = (destino: string) => {
    navegar(destino, { replace: true })
    enviarBorrador('Activa')
  }
  return (
    <Modal
      tipo="Éxito"
      titulo="Mapas guardados y collares actualizados"
      texto={`Los líderes ya tienen la ruta y el mapa funciona aunque te quedes sin cobertura. Se guardan como ${enumerar([nombres.potrero, ...nombres.bloqueos, nombres.ruta])}: puedes cambiarlos en la pestaña Zonas.`}
      accionPrincipal={{ texto: 'Aceptar', onClick: () => terminar('/mapa') }}
      accionSecundaria={{ texto: 'Ver en Zonas', onClick: () => terminar('/zonas') }}
    />
  )
}
