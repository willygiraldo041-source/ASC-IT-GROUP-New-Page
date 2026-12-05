/**
 * Datos de las oficinas de ASC IT GROUP (Colombia y España).
 * Fuente única reutilizada en Footer, sección de Contacto, página "Nosotros"
 * y el JSON-LD de SEO, para evitar duplicar direcciones y teléfonos.
 */

export interface Office {
  /** Clave i18n del país (messages: offices.<key>.country / .city) */
  key: 'colombia' | 'spain'
  /** Código de país para el componente <Flag /> */
  countryCode: 'co' | 'es'
  /** Dirección en una sola línea, tal cual se muestra */
  address: string
  /** Teléfono formateado para mostrar */
  phone: string
  /** Teléfono normalizado para enlaces tel: */
  phoneHref: string
  /** URL de Google Maps (search API) hacia la dirección */
  mapsUrl: string
  /** Correo comercial específico de la sede (opcional) */
  email?: string
}

function mapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

export const OFFICES: Office[] = [
  {
    key: 'colombia',
    countryCode: 'co',
    address: 'Cl. 81 #11-08, Chapinero, Bogotá, Colombia',
    phone: '+57 314 795 0662',
    phoneHref: 'tel:+573147950662',
    mapsUrl: mapsUrl('Cl. 81 #11-08, Chapinero, Bogotá, Colombia'),
  },
  {
    key: 'spain',
    countryCode: 'es',
    address: 'Calle de Peña Ubiña 1, 47013 Valladolid, España',
    phone: '+34 746 06 31 31',
    phoneHref: 'tel:+34746063131',
    mapsUrl: mapsUrl('Calle de Peña Ubiña 1, 47013 Valladolid, España'),
    email: 'comercial.spain@ascitgroup.com',
  },
]
