'use client';

import { useState } from 'react';

interface RelatedConcept {
  concept: string;
  explanation: string;
}

interface SimilarProblem {
  question: string;
  choices?: string[];
  answer: string;
  explanation: string;
}

interface FillInBlank {
  question: string;
  answer: string;
  hint: string;
}

export interface AnalysisResult {
  topic: string;
  topicAnalysis: string;
  relatedConcepts: RelatedConcept[];
  unitSummary: string;
  similarProblems: SimilarProblem[];
  fillInBlanks: FillInBlank[];
}

interface Props {
  result: AnalysisResult;
  count: number;
}

function SectionHeader({ emoji, title, color }: { emoji: string; title: string; color: string }) {
  return (
    <div className={`flex items-center gap-3 mb-4 pb-3 border-b-2 ${color}`}>
      <span className="text-2xl">{emoji}</span>
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    </div>
  );
}

function FillInBlankCard({ item, index }: { item: FillInBlank; index: number }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="bg-white/70 rounded-xl p-4 border border-purple-100 card-hover">
      <div className="flex items-start gap-3 mb-3">
        <span className="bg-purple-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold flex-shrink-0">
          {index + 1}
        </span>
        <p className="text-gray-800 font-medium leading-relaxed">{item.question}</p>
      </div>
      <div className="ml-10 space-y-2">
        {revealed ? (
          <div className="bg-purple-50 rounded-lg px-4 py-2 border-l-4 border-purple-400">
            <p className="text-purple-700 font-bold">정답: {item.answer}</p>
            {item.hint && <p className="text-gray-500 text-sm mt-1">💡 {item.hint}</p>}
          </div>
        ) : (
          <button
            onClick={() => setRevealed(true)}
            className="text-sm bg-purple-100 hover:bg-purple-200 text-purple-600 font-medium px-4 py-2 rounded-full transition"
          >
            정답 확인하기 👁️
          </button>
        )}
      </div>
    </div>
  );
}

function SimilarProblemCard({ item, index }: { item: SimilarProblem; index: number }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="bg-white/70 rounded-xl p-5 border border-rose-100 card-hover">
      <div className="flex items-start gap-3 mb-4">
        <span className="bg-rose-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
          {index + 1}
        </span>
        <p className="text-gray-800 font-medium leading-relaxed">{item.question}</p>
      </div>
      {item.choices && item.choices.length > 0 && (
        <div className="ml-11 mb-4 space-y-2">
          {item.choices.map((choice, ci) => (
            <div key={ci} className="text-gray-700 bg-gray-50 rounded-lg px-3 py-2 text-sm">
              {choice}
            </div>
          ))}
        </div>
      )}
      <div className="ml-11">
        {revealed ? (
          <div className="space-y-2">
            <div className="bg-rose-50 rounded-lg px-4 py-2 border-l-4 border-rose-400">
              <p className="text-rose-700 font-bold">정답: {item.answer}</p>
            </div>
            {item.explanation && (
              <div className="bg-amber-50 rounded-lg px-4 py-2 border-l-4 border-amber-400">
                <p className="text-amber-800 text-sm">💬 {item.explanation}</p>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => setRevealed(true)}
            className="text-sm bg-rose-100 hover:bg-rose-200 text-rose-600 font-medium px-4 py-2 rounded-full transition"
          >
            정답 및 해설 보기 👁️
          </button>
        )}
      </div>
    </div>
  );
}

export default function ResultDisplay({ result, count }: Props) {
  const [openSections, setOpenSections] = useState({
    topic: true,
    concepts: true,
    summary: true,
    similar: true,
    fillIn: true,
  });

  const toggle = (key: keyof typeof openSections) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Topic Analysis */}
      <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sky-100 card-hover">
        <button onClick={() => toggle('topic')} className="w-full text-left">
          <SectionHeader emoji="📌" title={`주제 분석: ${result.topic}`} color="border-sky-200" />
        </button>
        {openSections.topic && (
          <p className="text-gray-700 leading-relaxed ml-9">{result.topicAnalysis}</p>
        )}
      </div>

      {/* Related Concepts */}
      {result.relatedConcepts && result.relatedConcepts.length > 0 && (
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-amber-100 card-hover">
          <button onClick={() => toggle('concepts')} className="w-full text-left">
            <SectionHeader emoji="💡" title="관련 개념" color="border-amber-200" />
          </button>
          {openSections.concepts && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-2">
              {result.relatedConcepts.map((c, i) => (
                <div key={i} className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                  <p className="font-bold text-amber-700 mb-1">{c.concept}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{c.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Unit Summary */}
      {result.unitSummary && (
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-emerald-100 card-hover">
          <button onClick={() => toggle('summary')} className="w-full text-left">
            <SectionHeader emoji="📖" title="단원 핵심 개념 요약" color="border-emerald-200" />
          </button>
          {openSections.summary && (
            <p className="text-gray-700 leading-relaxed ml-9 whitespace-pre-line">{result.unitSummary}</p>
          )}
        </div>
      )}

      {/* Similar Problems */}
      {result.similarProblems && result.similarProblems.length > 0 && (
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-rose-100">
          <button onClick={() => toggle('similar')} className="w-full text-left">
            <SectionHeader emoji="❓" title={`유사 문제 (${result.similarProblems.length}개)`} color="border-rose-200" />
          </button>
          {openSections.similar && (
            <div className="space-y-4">
              {result.similarProblems.map((p, i) => (
                <SimilarProblemCard key={i} item={p} index={i} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Fill in the Blanks */}
      {result.fillInBlanks && result.fillInBlanks.length > 0 && (
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100">
          <button onClick={() => toggle('fillIn')} className="w-full text-left">
            <SectionHeader emoji="✏️" title={`빈칸 채우기 (${result.fillInBlanks.length}개)`} color="border-purple-200" />
          </button>
          {openSections.fillIn && (
            <div className="space-y-3">
              {result.fillInBlanks.map((item, i) => (
                <FillInBlankCard key={i} item={item} index={i} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer Clover */}
      <div className="text-center py-6 text-4xl">
        🍀 🍀 🍀
      </div>
    </div>
  );
}
