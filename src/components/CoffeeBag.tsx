export function CoffeeBag() {
  return (
    <svg className="bag" viewBox="0 0 240 320" role="img" aria-label="Pacote de café Grão da Serra">
      <ellipse cx="120" cy="305" rx="95" ry="10" fill="#000" opacity=".3" />
      <path d="M48 40h144l18 250q0 14-14 14H44q-14 0-14-14z" fill="#f2c14e" />
      <path d="M48 14h144v30H48z" fill="#d9a62e" />
      <path d="M48 44h144" stroke="#0f2a22" strokeWidth="2" strokeDasharray="6 5" />
      <rect x="55" y="92" width="130" height="160" rx="65" fill="#0f2a22" />
      <path d="M62 178l36-42 20 22 22-32 38 52z" fill="#3f8f6b" />
      <circle cx="150" cy="118" r="10" fill="#c8452d" />
      <g fill="#f4f7f5" textAnchor="middle" fontWeight="800">
        <text x="120" y="208" fontSize="22">Grão da</text>
        <text x="120" y="232" fontSize="22">Serra</text>
      </g>
      <text x="120" y="280" textAnchor="middle" fontSize="13" fill="#0f2a22">torra média, 250 g</text>
    </svg>
  );
}
