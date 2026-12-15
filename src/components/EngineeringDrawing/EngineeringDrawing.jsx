import { useId } from 'react';
import { platformLayers } from './platformLayers';

// All geometry uses the same isometric projection so the circuit traces sit on the boards.
const point = ([x, y, z]) => [x - y, (x + y) * 0.48 - z];
const points = (vertices) => vertices.map((vertex) => point(vertex).join(',')).join(' ');
const corners = (x, y, z, w, d) => [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]];
const graphite = ['#343b40', '#20262a', '#292f34', '#7b878e'];
const slate = ['#434b51', '#272d32', '#343b40', '#89949a'];
const circuit = ['#282f34', '#171c20', '#20272c', '#687981'];
const blue = ['#85bafa', '#41678e', '#547da9', '#c4dfff'];
const navy = ['#3c5776', '#263c55', '#304963', '#7192b8'];

function block(x, y, z, w, d, h, palette = graphite, key) {
  const [a, b, c, e] = corners(x, y, z + h, w, d);
  return (
    <g key={key} stroke={palette[3]} strokeWidth="1" strokeLinejoin="round">
      <polygon fill={palette[1]} points={points([e, c, [x + w, y + d, z], [x, y + d, z]])} />
      <polygon fill={palette[2]} points={points([b, c, [x + w, y + d, z], [x + w, y, z]])} />
      <polygon fill={palette[0]} points={points([a, b, c, e])} />
    </g>
  );
}

function trace(vertices, color = '#70818b', dashed = false, key) {
  return <polyline key={key} points={points(vertices)} fill="none" stroke={color} strokeWidth="1.1" strokeDasharray={dashed ? '4 5' : undefined} />;
}

const sequence = (count, render) => Array.from({ length: count }, (_, index) => render(index));

function chip(x, y, z, size, palette = graphite) {
  return (
    <g>
      {sequence(7, (i) => {
        const offset = size * (i + 1) / 8;
        return <g key={i} stroke="#96a2a7" strokeWidth="2">
          <polyline fill="none" points={points([[x - 4, y + offset, z], [x + size + 4, y + offset, z]])} />
          <polyline fill="none" points={points([[x + offset, y - 4, z], [x + offset, y + size + 4, z]])} />
        </g>;
      })}
      {block(x, y, z, size, size, 6, palette)}
    </g>
  );
}

function platform(exploded, activeLayer) {
  const board = (id) => ({
    'data-layer': id,
    className: `platform-board${id === activeLayer ? ' is-active' : ''}`,
    style: { '--layer-color': platformLayers[id].color, transform: `translateY(${exploded ? 0 : platformLayers[id].fold}px)` },
  });
  return (
    <g transform="translate(288 277)">
      {trace([[-120, -76, 0], [114, -76, 0], [114, 96, 0], [-120, 96, 0], [-120, -76, 0]], '#55616c', true)}
      {exploded && corners(-71, -68, 0, 142, 136).map(([x, y], i) => trace([[x, y, 0], [x, y, 138]], '#616e77', true, i))}
      <g {...board('storage')}>
        {block(-79, -74, 0, 158, 148, 7, circuit)}
        {block(-76, -71, 8, 152, 142, 14, graphite)}
        {sequence(13, (i) => trace([[-69 + i * 6, 71, 11], [-69 + i * 6, 71, 17]], '#74818a', false, i))}
        {sequence(3, (i) => block(43 + i * 8, 70, 13, 4, 2, 2, blue, i))}
        {trace([[-76,71,9],[76,71,9],[76,-71,9]], 'var(--layer-color)')}
      </g>
      <g {...board('cache')}>
        {block(-79, -74, 56, 158, 148, 5, navy)}
        {block(-79, -74, 62, 158, 148, 9, circuit)}
        {sequence(4, (i) => block(-60 + i * 31, 16, 71, 24, 31, 4, i === 2 ? navy : slate, i))}
        {sequence(5, (i) => trace([[-57, -55 + i * 5, 72], [-24 + i * 5, -55 + i * 5, 72], [-12 + i * 5, -43 + i * 5, 72], [-12 + i * 5, 4, 72]], '#6a7b84', false, i))}
        {block(26, -51, 71, 30, 23, 4, slate)}
        {trace([[-79,74,61],[79,74,61],[79,-74,61]], 'var(--layer-color)')}
      </g>
      <g {...board('service')}>
        {block(-79, -74, 114, 158, 148, 7, graphite)}
        {block(-75, -70, 121, 150, 140, 2, circuit)}
        {sequence(6, (i) => trace([[-65, 15 + i * 6, 124], [-34 + i * 4, 15 + i * 6, 124], [-23 + i * 4, 4 + i * 6, 124], [31 + i * 4, 4 + i * 6, 124]], '#647684', false, i))}
        {sequence(4, (i) => block(28, -54 + i * 16, 123, 26, 10, 3, i === 1 ? navy : slate, i))}
        {chip(-48, -48, 124, 53, graphite)}
        {sequence(6, (i) => block(-58 + 14 * i, 49, 123, 8, 6, 2, slate, i))}
        {trace([[-79,74,120],[79,74,120],[79,-74,120]], 'var(--layer-color)')}
      </g>
      <g {...board('gateway')}>
        {chip(-38, -38, 190, 76, navy)}
        {block(-32, -32, 196, 64, 64, 5, blue)}
        <g fill="none" stroke="#e3f1ff" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="square">
          <polyline points={points([[-14, -13, 202], [-3, -2, 202], [-14, 9, 202]])} />
          <polyline points={points([[1, 10, 202], [16, 10, 202]])} />
        </g>
      </g>
    </g>
  );
}

function backend() {
  return <g>
    <g fill="none" stroke="#718693" strokeDasharray="4 5">
      <path d="M152 94h126m97 0h57l71 -44h18m-89 44h81m-81 0 76 46h18" />
    </g>
    <g transform="translate(125 102)">
      {block(-24,-24,0,48,48,4,circuit)}
      {block(-24,-24,7,48,48,4,graphite)}
      {block(-24,-24,14,48,48,4,slate)}
      {block(-11,-14,18,22,3,1,navy)}
    </g>
    <g transform="translate(325 100)">
      {block(-39, -39, 0, 78, 78, 7, circuit)}
      {sequence(3, (j) => <g key={j}>{sequence(3, (i) => block(-32 + i * 22, -32 + j * 22, 19, 20, 20, 5, i === 1 && j === 1 ? blue : slate, i))}</g>)}
    </g>
    {['queue','notify','store'].map((name, i) => <g key={name} transform={`translate(538 ${44 + i * 51})`}>
      {block(-17,-17,0,34,34,5,graphite)}
      {block(-8,-8,5,16,i === 1 ? 5 : 12,2, i === 1 ? blue : navy)}
      <text x="43" y="3" fill="#a3afb5" fontSize="11" fontFamily="monospace">{name}</text>
    </g>)}
    <g fill="#a3afb5" fontSize="11" textAnchor="middle" fontFamily="monospace"><text x="125" y="146">request</text><text x="325" y="156">worker pool</text></g>
  </g>;
}

function security() {
  return <g transform="translate(191 116)">
    {block(-46, -44, 0, 92, 88, 5, circuit)}
    {block(-44, -42, 9, 88, 84, 4, graphite)}
    {trace([[-100, 30, 3], [-66, 30, 3], [-52, 16, 3], [-21, 16, 3]], '#89b4db', true)}
    {trace([[25, -12, 3], [66, -12, 3], [82, -28, 3], [110, -28, 3]], '#89b4db', true)}
    {block(-31, -21, 13, 62, 42, 8, slate)}
    <g transform="matrix(1 .48 0 1 -27 -37)" strokeLinejoin="round">
      <path d="M2 -19 27 -30 52 -20V1Q49 21 27 34Q5 21 2 1Z" fill="#293e54" stroke="#83a5c7" />
      <path d="M-3 -21 22 -32 47 -22V-1Q44 18 22 32Q0 18 -3 -1Z" fill="#587fa8" stroke="#b2d5f9" strokeWidth="1.4" />
      <path d="M4 -17 22 -25 40 -18V-1Q37 12 22 23Q7 12 4 -1Z" fill="none" stroke="#80a9d3" />
      <path d="m12 -2 7 7 15 -20" stroke="#d8ecff" strokeWidth="3" fill="none" />
    </g>
  </g>;
}

function linux() {
  return <g transform="translate(165 113)">
    {trace([[-96, -47, 0], [-51, -47, 0], [-34, -30, 0], [2, -30, 0]], '#8ca8c1', true)}
    {trace([[38, 5, 0], [78, 5, 0], [95, -12, 0], [120, -12, 0]], '#8ca8c1', true)}
    {sequence(3, (i) => <g key={i}>
      {block(-47, -33, i * 20, 94, 66, 13, i === 2 ? slate : graphite)}
      {sequence(6, (j) => trace([[-36 + j * 6, 33, 4 + i * 20], [-36 + j * 6, 33, 9 + i * 20]], '#a9bac6', false, j))}
      {block(24, 32, 5 + i * 20, 10, 2, 2, blue)}
    </g>)}
    {block(-34, -22, 53, 64, 42, 2, circuit)}
    {sequence(5, (i) => trace([[-25 + i * 7, -12, 56], [-25 + i * 7, 12, 56]], '#6c7d88', false, i))}
  </g>;
}

function product() {
  return <g>
    <g transform="translate(283 100)">
      {block(-94,-57,0,188,114,6,circuit)}
      {block(-88,-51,6,176,11,2,navy)}
      {block(-84,-32,6,30,79,2,slate)}
      {block(-47,-32,6,122,19,2,graphite)}
      {sequence(3, (i) => block(-46 + i * 42,-4,6,36,44,3,i === 1 ? navy : slate,i))}
    </g>
    <path d="m425 102 38 19 46 -25" fill="none" stroke="#8194a1" strokeDasharray="4 5" />
    <g transform="matrix(1 -.48 0 1 507 63)" strokeLinejoin="round">
      <rect x="4" y="3" width="48" height="94" rx="4" fill="#252e34" stroke="#7b878e" />
      <rect width="48" height="94" rx="4" fill="#303a40" stroke="#9aa5ac" />
      <rect x="5" y="9" width="38" height="8" fill="#80a9d7" />
      <rect x="5" y="24" width="38" height="23" fill="#45515a" />
      {sequence(3, (i) => <path key={i} d={`M5 ${54 + i * 8}h31`} stroke="#74818a" />)}
    </g>
    <g fill="#a3afb5" fontSize="11" textAnchor="middle" fontFamily="monospace"><text x="286" y="183">dashboard</text><text x="527" y="177">mobile</text></g>
  </g>;
}

const drawings = { backend, security, linux, product };

function platformOverlay(exploded, activeLayer, traceFrom) {
  const port = (layer) => [layer.port[0], layer.port[1] + (exploded ? 0 : layer.fold)];
  let route;
  if (traceFrom && activeLayer) {
    const [sx, sy] = port(platformLayers[traceFrom]);
    const [ex, ey] = port(platformLayers[activeLayer]);
    // Route along the isometric plane, then drop vertically to the receiving board.
    const bendY = sy + Math.abs(ex - sx) * 0.24;
    route = `M ${sx} ${sy} L ${(sx + ex) / 2} ${bendY} V ${ey + Math.abs(ex - sx) * 0.24} L ${ex} ${ey}`;
  }
  return (
    <g pointerEvents="none">
      {Object.entries(platformLayers).map(([id, layer]) => {
        const [x, y] = port(layer);
        const left = layer.side === 'left';
        const labelY = layer.labelY + (exploded ? 0 : layer.fold);
        return <g key={id} stroke={layer.color} opacity={activeLayer === id ? 1 : 0.6}>
          <path d={`M ${x} ${y} L ${x + (left ? -26 : 26)} ${labelY} H ${left ? 68 : 517}`} fill="none" />
          <circle cx={x} cy={y} r="3" fill={layer.color} />
          {activeLayer === id && <circle cx={x} cy={y} r="6" fill="none" />}
        </g>;
      })}
      {route && <g key={traceFrom + activeLayer} className="trace-route" fill="none" strokeLinecap="round">
        <path d={route} stroke="var(--signal)" strokeWidth="1.6" strokeDasharray="3 4" />
        <path className="trace-packet" d={route} pathLength="100" stroke="#fff" strokeWidth="3.5" />
      </g>}
    </g>
  );
}

/** @param {{ variant: 'platform' | 'backend' | 'security' | 'linux' | 'product', exploded?: boolean, activeLayer?: keyof typeof platformLayers, traceFrom?: keyof typeof platformLayers, onSelectLayer?: (id: string) => void }} props */
export default function EngineeringDrawing({ variant, exploded = true, activeLayer, traceFrom, onSelectLayer }) { // eslint-disable-line react/prop-types -- props documented above
  const grid = useId().replace(/:/g, '');
  const hero = variant === 'platform';
  const wide = variant === 'backend' || variant === 'product';
  const viewBox = hero ? '0 0 585 378' : wide ? '0 0 680 195' : '0 0 370 190';
  return (
    <svg className="engineering-drawing" viewBox={viewBox} aria-hidden="true">
      <defs>
        <pattern id={grid} width="84" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 0 84 40M0 40 84 0" fill="none" stroke="#52616b" strokeWidth=".65" strokeDasharray="2.8 4.8" opacity=".64" />
          <path d="M40 20h4m-2 -2v4" fill="none" stroke="#637580" strokeWidth=".65" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${grid})`} />
      {hero ? (
        <g onClick={(event) => {
          const id = event.target.closest('[data-layer]')?.dataset.layer;
          if (id) onSelectLayer?.(id);
        }}>
          {platform(exploded, activeLayer)}
          {platformOverlay(exploded, activeLayer, traceFrom)}
        </g>
      ) : drawings[variant]()}
    </svg>
  );
}
