import { legsOptions, shellOptions } from "./configurator.data";
import type { Chair2DLayer, ChairConfig } from "./configurator.data";

// Flat side view of the same chair: shows what a lightweight 2D configurator
// looks like. Also used as the poster while the 3D scene loads.
// Pass `layer` to draw a single transparent layer; every layer shares the same
// viewBox, so stacked layers line up exactly into the full chair.

type Props = {
  config: ChairConfig;
  className?: string;
  layer?: Chair2DLayer;
  /** Hide the soft floor shadow (e.g. on dark backgrounds). */
  shadow?: boolean;
};

export default function Chair2D({ config, className = "", layer, shadow = true }: Props) {
  const shell = shellOptions.find((option) => option.id === config.shell)!;
  const legs = legsOptions.find((option) => option.id === config.legs)!;
  const texture = `url(#tex-${config.material})`;
  const show = (id: Chair2DLayer) => !layer || layer === id;

  // Plain helper (not a component) so it is not re-created as a component each render.
  const upholstery = (x: number, y: number, w: number, h: number, r: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={config.color} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={texture} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#cushion-light)" />
    </g>
  );

  return (
    <svg
      viewBox="0 0 420 430"
      className={className}
      role={layer ? undefined : "img"}
      aria-hidden={layer ? true : undefined}
      aria-label={layer ? undefined : "2D side view of the configured lounge chair"}
    >
      <defs>
        <linearGradient id="cushion-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="wood-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
        <pattern id="tex-leather" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.7" fill="#000" opacity="0.08" />
          <circle cx="5" cy="4.5" r="0.5" fill="#fff" opacity="0.08" />
        </pattern>
        <pattern id="tex-fabric" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0H5M0 2.5H5" stroke="#000" strokeOpacity="0.12" strokeWidth="0.8" />
          <path d="M0 0V5M2.5 0V5" stroke="#fff" strokeOpacity="0.1" strokeWidth="0.8" />
        </pattern>
        <pattern id="tex-boucle" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="2.2" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.1" />
          <circle cx="0" cy="0" r="1.8" fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="1" />
        </pattern>
      </defs>

      {shadow && !layer && <ellipse cx="215" cy="402" rx="150" ry="14" fill="#000" opacity="0.08" />}

      {show("base") && (
        <g>
          <g fill={legs.hex}>
            <path d="M212 352 L262 380 L258 386 L208 360 Z" opacity="0.7" />
            <path d="M206 350 L96 392 L100 399 L214 362 Z" />
            <path d="M214 350 L334 392 L330 399 L206 362 Z" />
            <rect x="205" y="300" width="14" height="58" rx="4" />
            <rect x="168" y="294" width="88" height="9" rx="4" />
          </g>
          <g fill="#1a1a1a">
            <rect x="92" y="396" width="14" height="7" rx="3" />
            <rect x="324" y="396" width="14" height="7" rx="3" />
            <rect x="255" y="384" width="12" height="6" rx="3" opacity="0.7" />
          </g>
        </g>
      )}

      {show("shell") && (
        <g>
          <g fill={shell.hex}>
            <path d="M98 270 Q100 300 140 300 L300 296 Q322 294 322 276 L322 268 L98 268 Z" />
            <path d="M150 226 L300 222 Q308 222 308 230 L306 262 L160 266 Q148 250 150 226 Z" />
            <g transform="rotate(-14 110 280)">
              <rect x="88" y="118" width="22" height="168" rx="9" />
              <rect x="88" y="26" width="20" height="84" rx="8" />
            </g>
          </g>
          <g fill="url(#wood-shade)">
            <path d="M98 270 Q100 300 140 300 L300 296 Q322 294 322 276 L322 268 L98 268 Z" />
            <g transform="rotate(-14 110 280)">
              <rect x="88" y="118" width="22" height="168" rx="9" />
              <rect x="88" y="26" width="20" height="84" rx="8" />
            </g>
          </g>
          {/* Spine */}
          <g transform="rotate(-14 110 280)">
            <rect x="80" y="96" width="9" height="42" rx="3" fill={legs.hex} />
          </g>
        </g>
      )}

      {show("cushions") && (
        <g transform="rotate(-14 110 280)">
          {upholstery(110, 126, 44, 152, 20)}
          {upholstery(108, 30, 42, 78, 18)}
          <g fill="#000" opacity="0.28">
            <circle cx="132" cy="170" r="3" />
            <circle cx="132" cy="232" r="3" />
            <circle cx="129" cy="69" r="3" />
          </g>
        </g>
      )}

      {show("seat") && (
        <g>
          {upholstery(112, 232, 206, 44, 21)}
          {upholstery(150, 206, 156, 20, 10)}
          <g fill="#000" opacity="0.28">
            <circle cx="180" cy="238" r="3" />
            <circle cx="262" cy="238" r="3" />
          </g>
        </g>
      )}
    </svg>
  );
}
