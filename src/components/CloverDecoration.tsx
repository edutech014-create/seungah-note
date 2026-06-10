'use client';

const CLOVERS = [
  { top: '4%',  left: '2%',   size: 40, opacity: 0.25, delay: '0s',    rotate: 15  },
  { top: '8%',  right: '3%',  size: 32, opacity: 0.20, delay: '0.8s',  rotate: -20 },
  { top: '18%', left: '5%',   size: 24, opacity: 0.18, delay: '1.6s',  rotate: 30  },
  { top: '22%', right: '7%',  size: 48, opacity: 0.15, delay: '0.4s',  rotate: -10 },
  { top: '35%', left: '1%',   size: 36, opacity: 0.20, delay: '2.0s',  rotate: 45  },
  { top: '40%', right: '2%',  size: 28, opacity: 0.18, delay: '1.2s',  rotate: -35 },
  { top: '55%', left: '4%',   size: 44, opacity: 0.15, delay: '0.6s',  rotate: 20  },
  { top: '58%', right: '5%',  size: 30, opacity: 0.22, delay: '1.8s',  rotate: -15 },
  { top: '70%', left: '2%',   size: 26, opacity: 0.18, delay: '1.0s',  rotate: 50  },
  { top: '72%', right: '3%',  size: 38, opacity: 0.15, delay: '2.4s',  rotate: -40 },
  { top: '82%', left: '6%',   size: 34, opacity: 0.20, delay: '0.2s',  rotate: 25  },
  { top: '85%', right: '6%',  size: 42, opacity: 0.18, delay: '1.4s',  rotate: -8  },
  { top: '92%', left: '3%',   size: 28, opacity: 0.15, delay: '0.9s',  rotate: 35  },
  { top: '95%', right: '4%',  size: 32, opacity: 0.20, delay: '2.2s',  rotate: -25 },
  { top: '48%', left: '0.5%', size: 20, opacity: 0.12, delay: '1.7s',  rotate: 60  },
];

export default function CloverDecoration() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {CLOVERS.map((c, i) => (
        <div
          key={i}
          className="absolute select-none clover-float"
          style={{
            top: c.top,
            left: 'left' in c ? (c as { left: string }).left : undefined,
            right: 'right' in c ? (c as { right: string }).right : undefined,
            opacity: c.opacity,
            fontSize: c.size,
            animationDelay: c.delay,
            transform: `rotate(${c.rotate}deg)`,
          }}
        >
          🍀
        </div>
      ))}
    </div>
  );
}
