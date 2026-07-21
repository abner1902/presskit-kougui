// Padrão de geometria sagrada (Metatron's Cube) em SVG puro.
// Fica como camada de fundo, com baixa opacidade, criando textura
// sem competir com o texto por cima.
export default function SacredGeometryBg({ className = "" }) {
    return (
      <svg
        viewBox="0 0 800 800"
        className={`pointer-events-none select-none ${className}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <circle cx="400" cy="400" r="300" />
          <circle cx="400" cy="150" r="150" />
          <circle cx="400" cy="650" r="150" />
          <circle cx="184" cy="275" r="150" />
          <circle cx="184" cy="525" r="150" />
          <circle cx="616" cy="275" r="150" />
          <circle cx="616" cy="525" r="150" />
          <circle cx="400" cy="400" r="150" />
          <line x1="400" y1="0" x2="400" y2="800" />
          <line x1="50" y1="200" x2="750" y2="600" />
          <line x1="50" y1="600" x2="750" y2="200" />
          <line x1="184" y1="125" x2="616" y2="675" />
          <line x1="616" y1="125" x2="184" y2="675" />
          <polygon points="400,100 650,250 650,550 400,700 150,550 150,250" />
        </g>
      </svg>
    );
  }