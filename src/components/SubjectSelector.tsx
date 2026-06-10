'use client';

export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

const SUBJECTS: { name: Subject; emoji: string; gradient: string; border: string }[] = [
  { name: '국어', emoji: '📖', gradient: 'from-sky-400 to-blue-500',      border: 'border-sky-300'    },
  { name: '영어', emoji: '🔤', gradient: 'from-amber-400 to-orange-500',  border: 'border-amber-300'  },
  { name: '수학', emoji: '➕', gradient: 'from-rose-400 to-pink-500',     border: 'border-rose-300'   },
  { name: '과학', emoji: '🔬', gradient: 'from-emerald-400 to-green-500', border: 'border-emerald-300'},
  { name: '역사', emoji: '🏛️', gradient: 'from-violet-400 to-purple-500', border: 'border-violet-300' },
];

interface Props {
  selected: Subject | null;
  onSelect: (s: Subject) => void;
}

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {SUBJECTS.map((s) => {
        const isSelected = selected === s.name;
        return (
          <button
            key={s.name}
            onClick={() => onSelect(s.name)}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-full font-bold text-base
              transition-all duration-200 transform hover:scale-105 active:scale-95
              shadow-md border-2
              ${isSelected
                ? `bg-gradient-to-r ${s.gradient} text-white ${s.border} scale-105 shadow-lg`
                : `bg-white/70 text-gray-600 ${s.border} hover:bg-white`
              }
            `}
          >
            <span className="text-sm">🍀</span>
            <span>{s.name}</span>
            {isSelected && <span className="text-sm">✓</span>}
          </button>
        );
      })}
    </div>
  );
}
