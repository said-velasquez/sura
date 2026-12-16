// 5.4 Mover o editar forma, o Editar puntos - SCRUM-168, SCRUM-215
// Figma (página App, fila "Flujo 1 - Ver, renombrar, editar y eliminar mis zonas guardadas"),
// una versión por tipo de zona, y el modal del envío:
//   5.4 Editar forma - Potrero (549:7867)
//   5.4 Editar forma - Zona bloqueada (549:8073)
//   5.4 Editar puntos - Ruta (549:8284)
//   5.5 Sincronizando la zona editada (549:8485)
// Edición de una zona guardada en un solo paso, con la pestaña Zonas activa: se arrastran los puntos
// de esa zona; el potrero y la zona bloqueada, además, se mueven enteros con el asa del centro o
// arrastrando desde dentro (la ruta no: solo sus puntos). Fuera de la zona, el dedo mueve el mapa.
// Una zona bloqueada en línea (SCRUM-217) se edita igual: sus puntos, o entera con el asa o
// arrastrando sobre la franja; al guardar sigue siendo línea y no se comprueba su forma. Las demás zonas del lote (potrero, zonas
// bloqueadas y ruta) se ven de fondo y sin asas, como las capas de Figma que allí dependen de las
// variables del prototipo. El
// potrero se edita con 12 puntos como mucho. "Cancelar" vuelve a 5.0 sin cambios; "Guardar y enviar"
// abre 5.5 Enviando la zona (2 s) y vuelve a 5.0 con la zona cambiada, el mismo nombre y la hora
// nueva (sin cobertura, pendiente de envío). Si los bordes se cruzan o la zona es demasiado pequeña
// (en metros del terreno, como al dibujarla),
// sale 1.2.1 Trazo no válido y "Reintentar" vuelve a la edición con sus puntos. En la ruta, si el
// último punto sale del potrero, sale el aviso de 1.4 y no se puede guardar. Si al cambiar el potrero
// el final de la ruta queda fuera, ese punto se lleva al centro del potrero nuevo.
import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import AvisoEnLinea from '../../../componentes/AvisoEnLinea'
import Boton from '../../../componentes/Boton'
import Modal from '../../../componentes/Modal'
import PantallaDelMapa, { ConAtribucion } from '../../../componentes/PantallaDelMapa'
import RebanoEnElMapa, { centrosDeLideres } from '../../../componentes/RebanoEnElMapa'
import RutaEnElMapa from '../../../componentes/RutaEnElMapa'
import SuperficieDeEdicion from '../../../componentes/SuperficieDeEdicion'
import ZonaBloqueada from '../../../componentes/ZonaBloqueada'
import ZonaDePasto from '../../../componentes/ZonaDePasto'
import { anchoDeFranja, sobreLaFranja } from '../../../componentes/franja'
import { aCoordenadas, aPixel, centroDe, irA, pixelesDeMetros, volverA, vistaActual, type Coordenadas } from '../../../estado/mapa'
import { useSura } from '../../../estado/useSura'
import TrazoNoValido from '../potrero-y-bloqueo/1-2-1-TrazoNoValido'
import { AREA_MINIMA, AREA_MINIMA_DE_BLOQUEO, formaValida, reducirPuntos } from '../potrero-y-bloqueo/trazo'
import { dentroDe, puntoDeDentro } from '../ruta-y-envio/geometria'
import { delLote, useZonaDeLaRuta } from './usarZona'
import estilos from './EditarZona.module.css'

/** Puntos que se pueden arrastrar en el potrero. */
const MAXIMO_DE_PUNTOS_DEL_POTRERO = 12
const DURACION_DEL_ENVIO_MS = 2000

const avisoDe = {
  Potrero: { titulo: 'Mueve el potrero o cambia su forma', detalle: 'Arrastra el centro para llevarlo a otro sitio, o sus puntos para cambiarlo.' },
  'Zona bloqueada': {
    titulo: 'Mueve la zona bloqueada o cambia su forma',
    detalle: 'Arrastra el centro para llevarla a otro sitio, o sus puntos para cambiarla.',
  },
  Ruta: { titulo: 'Mueve los puntos de la ruta', detalle: 'Arrástralos por donde quieras que pase el rebaño. El último va dentro del potrero.' },
}

export default function EditarZona() {
  const navegar = useNavigate()
  const guardarZona = useSura((s) => s.guardarZona)
  const { lote, zonas, clave, zona, volver } = useZonaDeLaRuta()
  const original =
    zona && zonas
      ? zona.tipo === 'Potrero'
        ? zonas.potrero!.puntos
        : zona.tipo === 'Ruta'
          ? zonas.ruta!.puntos
          : zonas.bloqueos[Number(clave.replace('bloqueo-', ''))].puntos
      : []
  // El potrero dibujado a mano tiene muchos puntos: se reduce a 12 como mucho para poder moverlos.
  const [puntos, setPuntos] = useState<Coordenadas[]>(() =>
    zona?.tipo === 'Potrero' ? reducirPuntos(original.map((c) => aPixel(c)), MAXIMO_DE_PUNTOS_DEL_POTRERO).map((p) => aCoordenadas(p)) : original,
  )
  const [modal, setModal] = useState<'no-valida' | 'enviando' | null>(null)
  const [progreso, setProgreso] = useState(0)

  // Al entrar, el mapa se centra en la zona; al salir, vuelve a donde estaba.
  useEffect(() => {
    if (!original.length) return
    const vista = vistaActual()
    irA(centroDe(original))
    return () => volverA(vista)
    // Solo al entrar: la zona guardada no cambia mientras se edita.
  }, [])

  // Al terminar 5.5 se guarda la zona y se vuelve a Zonas. Si el potrero nuevo deja fuera el final de
  // la ruta, ese punto va al centro del potrero.
  const terminarEnvio = () => {
    if (!zona || !zonas || !lote) return
    const ruta = zonas.ruta?.puntos
    const rutaAjustada =
      zona.tipo === 'Potrero' && ruta?.length && !dentroDe(ruta[ruta.length - 1], puntos)
        ? [...ruta.slice(0, -1), puntoDeDentro(puntos)]
        : undefined
    guardarZona(lote.id, clave, puntos, navigator.onLine ? 'Activa' : 'Pendiente de envío', rutaAjustada)
    navegar(volver, { replace: true })
  }
  const alTerminarElEnvio = useRef(terminarEnvio)
  useEffect(() => {
    alTerminarElEnvio.current = terminarEnvio
  })

  // 5.5: la barra se llena en 2 s.
  useEffect(() => {
    if (modal !== 'enviando') return
    const inicio = performance.now()
    let cuadro = 0
    const avanzar = (ahora: number) => {
      const t = Math.min((ahora - inicio) / DURACION_DEL_ENVIO_MS, 1)
      setProgreso(t)
      if (t < 1) cuadro = requestAnimationFrame(avanzar)
      else alTerminarElEnvio.current()
    }
    cuadro = requestAnimationFrame(avanzar)
    return () => cancelAnimationFrame(cuadro)
  }, [modal])

  if (!lote || !zonas || !zona) return <Navigate to={volver} replace />

  const potrero = zonas.potrero
  const rutaCompleta = zona.tipo !== 'Ruta' || (potrero !== null && dentroDe(puntos[puntos.length - 1], potrero.puntos))
  const mover = (indice: number, punto: Coordenadas) => setPuntos((p) => p.map((q, i) => (i === indice ? punto : q)))

  const indiceDelBloqueo = zona.tipo === 'Zona bloqueada' ? Number(clave.replace('bloqueo-', '')) : -1
  const forma = zonas.bloqueos[indiceDelBloqueo]?.forma ?? 'Área'

  const guardar = () => {
    if (zona.tipo !== 'Ruta' && forma === 'Área') {
      const areaMinima = zona.tipo === 'Potrero' ? AREA_MINIMA : AREA_MINIMA_DE_BLOQUEO
      if (!formaValida(puntos.map((c) => aPixel(c)), areaMinima)) {
        setModal('no-valida')
        return
      }
    }
    setModal('enviando')
  }

  const lideres = centrosDeLideres(lote.id, lote.lideres)
  // La ruta arranca en el líder más cercano a su primer punto.
  const inicioDe = (ruta: Coordenadas[]) => lideres.reduce((a, b) => (distancia(b, ruta[0]) < distancia(a, ruta[0]) ? b : a))
  const rutaDeFondo = zona.tipo !== 'Ruta' && zonas.ruta?.puntos.length ? zonas.ruta.puntos : null
  const aviso = rutaCompleta
    ? { tipo: 'Información' as const, ...avisoDe[zona.tipo] }
    : { tipo: 'Aviso' as const, titulo: 'El último punto tiene que ir dentro de la zona', detalle: 'Toca dentro del pasto para terminar la ruta' }

  return (
    <PantallaDelMapa
      mapa={
        <>
          {zona.tipo === 'Potrero' ? (
            <ZonaDePasto puntos={puntos} estado="Editando" etiqueta={zona.nombre} />
          ) : (
            potrero && <ZonaDePasto puntos={potrero.puntos} estado={zonas.estado} etiqueta={potrero.nombre} />
          )}
          {zonas.bloqueos.map((b, i) =>
            i === indiceDelBloqueo ? (
              <ZonaBloqueada key={i} puntos={puntos} forma={forma} estado="Editando" etiqueta={zona.nombre} />
            ) : (
              <ZonaBloqueada
                key={i}
                puntos={b.puntos}
                forma={b.forma}
                estado={zonas.estado === 'Activa' ? 'Activa' : 'Borrador'}
                etiqueta={b.nombre}
              />
            ),
          )}
          {rutaDeFondo && <RutaEnElMapa inicio={inicioDe(rutaDeFondo)} puntos={rutaDeFondo} />}
          <RebanoEnElMapa lote={lote.id} soloLideres lideres={lote.lideres} />
          {zona.tipo === 'Ruta' && <RutaEnElMapa inicio={inicioDe(puntos)} puntos={puntos} />}
        </>
      }
      superficie={
        !modal && (
          <SuperficieDeEdicion
            puntos={puntos}
            onMover={mover}
            zonaEntera={
              zona.tipo === 'Ruta'
                ? undefined
                : {
                    etiqueta: `Mover ${zona.nombre}`,
                    forma,
                    contiene: (p) =>
                      forma === 'Línea'
                        ? sobreLaFranja(p, puntos.map((c) => aPixel(c)), anchoDeFranja(pixelesDeMetros, puntos[0][1]))
                        : dentroDe(aCoordenadas(p), puntos),
                    onMover: setPuntos,
                  }
            }
          />
        )
      }
      arriba={
        <ConAtribucion ancha>
          <AvisoEnLinea tipo={aviso.tipo} titulo={aviso.titulo} detalle={aviso.detalle} />
        </ConAtribucion>
      }
      acciones={
        <div className={estilos.acciones}>
          <Boton tipo="Secundario" texto="Cancelar" onClick={() => navegar(volver, { replace: true })} />
          <span className={estilos.guardar}>
            <Boton texto="Guardar y enviar" anchoCompleto estado={rutaCompleta ? 'Por defecto' : 'Desactivado'} onClick={guardar} />
          </span>
        </div>
      }
    >
      {modal === 'no-valida' && <TrazoNoValido onReintentar={() => setModal(null)} />}
      {modal === 'enviando' && (
        <Modal
          tipo="Carga"
          titulo="Enviando la zona"
          texto={`Enviando el cambio a ${lote.lideres} ${lote.lideres === 1 ? 'collar líder' : 'collares líderes'} ${delLote(lote.nombre)}.`}
          progreso={progreso}
        />
      )}
    </PantallaDelMapa>
  )
}

/** Distancia en la pantalla entre dos puntos del terreno (para elegir el líder más cercano). */
function distancia(a: Coordenadas, b: Coordenadas) {
  const [pa, pb] = [aPixel(a), aPixel(b)]
  return Math.hypot(pa[0] - pb[0], pa[1] - pb[1])
}
