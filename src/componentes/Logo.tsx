// Logo - Figma: página Components, nodo 35:238.
// "sura" en Barlow SemiBold con la s modificada: el trazo es el rebaño y el punto, el líder que va delante.
// Completo: bienvenida y cabeceras. Símbolo: la s sobre petróleo (icono de la app).
// Inicio: la s sola, para la animación de la pantalla de inicio, donde se pone en blanco.
// Una sola tinta: acción principal sobre fondos claros (Completo e Inicio se tiñen con la prop "invertido").
// Los dibujos son los SVG exportados de Figma, en public/logo/.
import estilos from './Logo.module.css'

export type VersionDeLogo = 'Completo' | 'Símbolo' | 'Inicio'

type Props = {
  version?: VersionDeLogo
  /** Tinta blanca (texto invertido) en lugar de acción principal. No afecta al Símbolo. */
  invertido?: boolean
}

const archivo: Record<VersionDeLogo, string> = {
  Completo: '/logo/completo.svg',
  Símbolo: '/logo/simbolo.svg',
  Inicio: '/logo/inicio.svg',
}

const clase: Record<VersionDeLogo, string> = {
  Completo: estilos.completo,
  Símbolo: estilos.simbolo,
  Inicio: estilos.inicio,
}

export default function Logo({ version = 'Completo', invertido = false }: Props) {
  if (version === 'Símbolo') {
    return <img className={estilos.simbolo} src={archivo.Símbolo} alt="Sura" />
  }
  return (
    <span
      role="img"
      aria-label="Sura"
      className={`${estilos.tinta} ${clase[version]} ${invertido ? estilos.invertido : ''}`}
      style={{ maskImage: `url(${archivo[version]})`, WebkitMaskImage: `url(${archivo[version]})` }}
    />
  )
}
