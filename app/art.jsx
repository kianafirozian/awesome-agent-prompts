export function TerminalArt() {
  return (
    <svg
      className="art"
      aria-hidden="true"
      viewBox="0 0 360 200"
      fill="#ff7445"
      shapeRendering="crispEdges"
    >
      <defs>
        <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#55565b" />
        </pattern>
        <path id="star" d="M8 0h4v8h8v4h-8v8H8v-8H0V8h8z" />
      </defs>
      <rect width="360" height="200" fill="url(#grid)" />
      <use href="#star" x="48" y="52" />
      <use href="#star" x="285" y="100" />
      <use href="#star" x="86" y="126" fill="#fff3cd" />
      <use href="#star" x="250" y="20" fill="#fff3cd" />
      <path fill="#101012" d="M76 171h205v9H76z" />
      <g transform="translate(113 23) scale(4)">
        <path fill="#aaa498" d="M4 0h29v1h2v1h1v25h-1v1h-3v4H3v-6H0V3h1V1h3z" />
        <path fill="#fff2d6" d="M2 0h27v1h2v26H0V2h1V1h1z" />
        <path fill="#c6bcaa" d="M2 2h27v19H2zM1 27h29v5H1z" />
        <path
          fill="#191b21"
          d="M5 3h21v1h2v15H4V4h1zM4 29h14v1H4zM32 6h3v1h-3zm0 2h3v1h-3zm0 2h3v1h-3z"
        />
        <path d="M9 7h3v2h2v2h2v2h-2v2h-2v2H9v-2h2v-2h2v-2h-2V9H9zM17 15h6v2h-6zM24 23h4v2h-4z" />
        <path fill="#534f47" d="M3 23h7v1H3z" />
        <path fill="#fff2d6" d="M0 33h28v1h2v2h2v2H-4v-2h2v-2h2z" />
        <path
          fill="#aaa498"
          d="M-4 38h36v1H-4zM1 34h25v1H1zM0 36h9v1H0zm18 0h10v1H18z"
        />
      </g>
    </svg>
  );
}

const faces = [
  [
    "00111100",
    "01111110",
    "11111111",
    "10100101",
    "11111111",
    "00111100",
    "01000010",
  ],
  [
    "01000010",
    "00100100",
    "01111110",
    "11011011",
    "11111111",
    "10111101",
    "01000010",
  ],
  [
    "00111100",
    "01111110",
    "11011011",
    "11011011",
    "11111111",
    "01100110",
    "11000011",
  ],
  [
    "00111100",
    "01100110",
    "00000110",
    "00011100",
    "00011000",
    "00000000",
    "00011000",
  ],
];
export function Avatar({ item }) {
  const face = faces[item.face] || faces[3];
  return (
    <svg
      aria-hidden="true"
      width="30"
      height="30"
      viewBox="-2 -2.5 12 12"
      style={{ background: item.color, borderRadius: 8 }}
    >
      {face.map((row, y) =>
        [...row].map(
          (cell, x) =>
            cell === "1" && (
              <rect key={x} x={x} y={y} width="1" height="1" fill="#242329" />
            ),
        ),
      )}
    </svg>
  );
}
