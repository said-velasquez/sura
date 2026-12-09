// Iconos propios de Sura que no están en Lucide (Figma: página Foundations, marco Iconos).
// Mismo formato que Lucide (24 × 24, trazo 2, extremos redondeados), para usarlos igual que el resto.
import { createLucideIcon } from 'lucide-react'

/** Polígono: dibujar el potrero. */
export const IconoPoligono = createLucideIcon('Poligono', [
  [
    'path',
    {
      d: 'M10.8299 2.37989C11.1706 2.13418 11.5799 2.00195 11.9999 2.00195C12.4199 2.00195 12.8293 2.13418 13.1699 2.37989L21.1699 8.11989C21.5151 8.36854 21.772 8.72077 21.9032 9.1254C22.0345 9.53002 22.0334 9.96596 21.8999 10.3699L18.8599 19.6299C18.7275 20.029 18.4726 20.3762 18.1315 20.6221C17.7904 20.8681 17.3805 21.0003 16.9599 20.9999H7.03994C6.61942 21.0003 6.20948 20.8681 5.86839 20.6221C5.52729 20.3762 5.2724 20.029 5.13994 19.6299L2.09994 10.3699C1.96652 9.96596 1.96537 9.53002 2.09664 9.1254C2.22792 8.72077 2.48479 8.36854 2.82994 8.11989L10.8299 2.37989Z',
      key: 'poligono',
    },
  ],
])

/** Bloquear zona: valla de obra. */
export const IconoBloquearZona = createLucideIcon('BloquearZona', [
  [
    'path',
    {
      d: 'M8 7L4 14M14 7L10 14M20 7L16 14M6 14V20M6 20H4M6 20H8M18 14V20M18 20H16M18 20H20M3 7H21V14H3V7Z',
      key: 'valla',
    },
  ],
])

/** Ruta: camino que acaba en un pin. */
export const IconoRuta = createLucideIcon('Ruta', [
  [
    'path',
    {
      d: 'M7 18.9998C7 20.1044 6.10457 20.9998 5 20.9998C3.89543 20.9998 3 20.1044 3 18.9998C3 17.8952 3.89543 16.9998 5 16.9998C6.10457 16.9998 7 17.8952 7 18.9998ZM7 18.9998H14C14.7956 18.9998 15.5587 18.6837 16.1213 18.1211C16.6839 17.5585 17 16.7955 17 15.9998C17 15.2042 16.6839 14.4411 16.1213 13.8785C15.5587 13.3159 14.7956 12.9998 14 12.9998H10C9.20435 12.9998 8.44129 12.6837 7.87868 12.1211C7.31607 11.5585 7 10.7955 7 9.9998C7 9.20415 7.31607 8.44109 7.87868 7.87848C8.44129 7.31587 9.20435 6.9998 10 6.9998H14M19 10.9998C19 10.9998 16 8.2998 16 5.7998C16 5.00416 16.3161 4.24109 16.8787 3.67848C17.4413 3.11588 18.2044 2.7998 19 2.7998C19.7956 2.7998 20.5587 3.11588 21.1213 3.67848C21.6839 4.24109 22 5.00416 22 5.7998C22 8.2998 19 10.9998 19 10.9998Z',
      key: 'ruta',
    },
  ],
])

/** Editar: lápiz para cambiar el nombre de una zona (5.1). */
export const IconoEditar = createLucideIcon('Editar', [
  ['path', { d: 'M13.5 4.5L17.5 8.5M4 18V14L15 3L19 7L8 18H4Z', key: 'editar' }],
])
