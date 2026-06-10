'use client';

const COUNT_OPTIONS = [1, 2, 3, 4, 5, 10];

interface Props {
  count: number;
  onCountChange: (n: number) => void;
}

export default function ProblemCountSelector({ count, onCountChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center items-center">
      <span className="text-gray-500 font-medium mr-2">유사 문제:</span>
      {COUNT_OPTIONS.map((n) => (
        <button
          key={n}
          onClick={() => onCountChange(n)}
          className={`
            w-14 h-14 rounded-full font-bold text-lg transition-all duration-200
            transform hover:scale-110 active:scale-95 shadow-md
            ${count === n
              ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-emerald-200 scale-110 ring-2 ring-emerald-300'
              : 'bg-white/80 text-gray-600 hover:bg-emerald-50 hover:text-emerald-600'
            }
          `}
        >
          {n}
        </button>
      ))}
      <span className="text-gray-400 text-sm ml-2">+ 빈칸 문제 10개 자동 생성</span>
    </div>
  );
}
