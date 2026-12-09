// 0 Inicio (pantalla de inicio animada) - SCRUM-123
// Figma (página App, fila "Flujo 1 - Entender Sura la primera vez que la abro"):
//   0 Inicio - arranque (201:3277) y 0 Inicio - Pantalla de inicio (201:3293)
// Animación copiada de la línea de tiempo de Figma (4,8 s): sobre petróleo se dibuja la s del
// logo, aparece el punto del líder, la s se encoge hasta su sitio en el Logo mientras el fondo
// pasa a papel y, al final, aparece el contenido de Bienvenida 1.
// A los 4,2 s pasa sola a Bienvenida 1 (sin fundido, porque ya se ve igual); al tocar, antes.
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import ContenidoDeBienvenida, { BIENVENIDAS } from './ContenidoDeBienvenida'
import estilos from './Inicio.module.css'

const PASA_SOLA_TRAS_MS = 4200

export default function Inicio() {
  const navegar = useNavigate()

  useEffect(() => {
    // Con "reducir movimiento" no se anima: se va directamente a Bienvenida 1.
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const temporizador = window.setTimeout(
      () => navegar('/bienvenida/1', { replace: true, state: { desdeInicio: true } }),
      sinMovimiento ? 0 : PASA_SOLA_TRAS_MS,
    )
    return () => window.clearTimeout(temporizador)
  }, [navegar])

  const saltar = () => navegar('/bienvenida/1', { replace: true })

  return (
    <div className={estilos.pantalla} onClick={saltar}>
      <div className={estilos.papel} />
      <div className={estilos.escena}>
        <SDelLider />
        <ContenidoDeBienvenida
          bienvenida={BIENVENIDAS[1]}
          onSiguiente={() => navegar('/bienvenida/2')}
          onSaltar={() => navegar('/entrar')}
          clases={{ logo: estilos.logo, resto: estilos.resto }}
        />
      </div>
    </div>
  )
}

/** La s del logo a tamaño grande (SVG exportado de Figma): el trazo se descubre con una máscara. */
function SDelLider() {
  return (
    <svg className={estilos.s} viewBox="0 0 142 176" fill="none" aria-hidden="true">
      <mask id="mascara-s" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="-22" y="-13" width="166" height="200">
        <path
          className={estilos.mascara}
          pathLength={1}
          d="M-9.2879 119.532L11.3406 130.906L15.0423 132.656L18.744 134.439L22.0419 136.829L23.8927 140.497L25.7772 144.131L28.3684 147.294L31.3971 150.054L34.7623 152.443L38.3293 154.462L42.0647 156.145L45.9346 157.491L49.9056 158.534L53.9438 159.342L58.0156 159.88L62.0875 160.284L66.193 160.553L70.2985 160.789L74.404 160.654L78.4759 160.284L82.5814 159.914L86.6533 159.308L90.6915 158.568L94.6288 157.457L98.4987 156.078L102.167 154.294L105.667 152.107L108.897 149.583L111.623 146.52L113.81 143.054L115.19 139.184L116.267 135.213L117.209 131.243L118.017 127.204V123.132L117.108 119.128L116.099 115.157L114.786 111.253L112.801 107.653L110.041 104.624L106.743 102.201L103.176 100.182L99.4746 98.3647L95.7056 96.7831L91.8693 95.3024L87.9994 93.99L84.0957 92.6776L80.1921 91.3652L76.2885 90.0864L72.3849 88.8076L68.4813 87.5625L64.5441 86.3511L60.6405 85.1396L56.7032 83.9618L52.8333 82.5821L48.9633 81.2023L45.127 79.7553L41.3244 78.1737L37.6227 76.4238L34.0219 74.4047L30.724 71.9818L27.83 69.0877L25.5753 65.6889L24.2629 61.7853L23.2197 57.8144L22.3448 53.8098L22.0755 49.7379L22.8159 45.6997L23.6908 41.6952L24.734 37.7243L25.9455 33.787L27.931 30.1863L30.6567 27.124L33.82 24.5328L37.2861 22.3454L40.9878 20.5619L44.8578 19.1821L48.795 18.0716L52.8333 17.3313L56.9051 16.7929L61.0106 16.3554L64.9479 15.4468L84.9034 12.3508"
        />
      </mask>
      <g mask="url(#mascara-s)">
        <path
          className={estilos.tinta}
          d="M0 128.214C0 137.188 2.91649 145.32 8.74946 152.611C14.5824 159.903 22.8271 165.623 33.4835 169.774C44.1399 173.924 56.535 175.999 70.6687 175.999C91.5328 175.999 108.247 171.456 120.81 162.37C133.373 153.284 139.655 140.777 139.655 124.849C139.655 114.304 136.851 105.723 131.242 99.1051C125.633 92.4869 118.791 87.327 110.714 83.6253C102.638 79.9236 92.6545 76.278 80.7642 72.6885L73.3608 70.6693C61.0219 67.3042 52.2163 64.2194 46.9442 61.4151C41.6721 58.6108 39.036 54.5165 39.036 49.1322C39.036 43.2992 41.7843 38.7563 47.2807 35.5033C52.7772 32.2503 59.9001 30.6237 68.6496 30.6237C71.2744 30.6237 73.7647 30.7584 76.1203 31.0276C78.7676 31.4538 80.0912 30.3209 80.0912 27.6287V4.54363C80.0912 1.85149 78.7451 0.404454 76.053 0.202543C73.7647 0.0679362 71.409 0.000640869 68.9861 0.000640869C48.7951 0.000640869 32.53 4.6558 20.1911 13.9661C7.85208 23.2764 1.68259 35.7837 1.68259 51.4878C1.68259 61.8077 4.37473 70.2767 9.75901 76.8949C15.1433 83.5131 21.7615 88.7291 29.6136 92.543C37.4656 96.3569 47.1125 99.9464 58.5541 103.312L71.3417 107.35C81.6616 110.266 89.1211 113.014 93.7202 115.594C98.3192 118.174 100.619 122.044 100.619 127.204C100.619 132.813 97.8145 137.468 92.2058 141.17C86.5972 144.871 79.306 146.722 70.3322 146.722C60.9097 146.722 53.1137 144.647 46.9442 140.497C40.7747 136.346 37.69 131.467 37.69 125.858V125.185C37.69 124.063 37.2974 123.11 36.5122 122.325C35.727 121.54 34.7735 121.147 33.6518 121.147H4.03821C2.91649 121.147 1.96302 121.54 1.17781 122.325C0.392604 123.11 0 124.063 0 125.185V128.214Z"
        />
      </g>
      <circle className={`${estilos.tinta} ${estilos.punto}`} cx="120.473" cy="28.6046" r="20.864" />
    </svg>
  )
}
