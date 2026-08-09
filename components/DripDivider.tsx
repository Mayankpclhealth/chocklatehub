interface DripDividerProps {
  color?: string;
  flip?: boolean;
  className?: string;
}

// Builds one continuous scalloped "drip" path across the width of the
// viewBox, plus a few loose drops — like ganache dripping off a bar edge.
function buildDripPath() {
  const unit = 60;
  const total = 1440;
  let d = "M0,20 ";
  for (let x = 0; x < total; x += unit) {
    d += `Q${x + 30},90 ${x + 60},20 `;
  }
  d += "Z";
  return d;
}

const DRIP_PATH = buildDripPath();

export default function DripDivider({ color = "#2B1710", flip = false, className = "" }: DripDividerProps) {
  return (
    <div className={`w-full leading-none overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={`block h-[40px] w-full sm:h-[60px] md:h-[80px] ${flip ? "rotate-180" : ""}`}
      >
        <path d={DRIP_PATH} fill={color} />
        <circle cx="150" cy="88" r="6" fill={color} />
        <circle cx="510" cy="88" r="8" fill={color} />
        <circle cx="870" cy="88" r="5" fill={color} />
        <circle cx="1230" cy="88" r="7" fill={color} />
      </svg>
    </div>
  );
}
