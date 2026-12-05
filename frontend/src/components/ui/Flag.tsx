interface FlagProps {
  country: 'co' | 'es'
  className?: string
}

/**
 * Banderas dibujadas a mano como SVG inline (sin dependencias), para evitar
 * que los emojis 🇨🇴/🇪🇸 se muestren como "CO"/"ES" en Windows.
 * Tamaño ~28x20 px con esquinas ligeramente redondeadas.
 */
export function Flag({ country, className = '' }: FlagProps) {
  const label = country === 'co' ? 'Colombia' : 'España'

  return (
    <span
      role="img"
      aria-label={label}
      className={`inline-block h-5 w-7 shrink-0 overflow-hidden rounded-[3px] align-middle ring-1 ring-white/20 ${className}`}
    >
      <svg
        viewBox="0 0 28 20"
        width="28"
        height="20"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-full w-full"
      >
        {country === 'co' ? (
          <>
            {/* Amarillo 50% (mitad superior) */}
            <rect width="28" height="10" fill="#FCD116" />
            {/* Azul 25% */}
            <rect y="10" width="28" height="5" fill="#003893" />
            {/* Rojo 25% */}
            <rect y="15" width="28" height="5" fill="#CE1126" />
          </>
        ) : (
          <>
            {/* Rojo-amarillo-rojo en proporción 1:2:1 (5-10-5), sin escudo */}
            <rect width="28" height="20" fill="#AA151B" />
            <rect y="5" width="28" height="10" fill="#F1BF00" />
          </>
        )}
      </svg>
    </span>
  )
}
