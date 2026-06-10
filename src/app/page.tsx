'use client';

import { useState } from 'react';
import SubjectSelector, { Subject } from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import ResultDisplay, { AnalysisResult } from '@/components/ResultDisplay';

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [count, setCount] = useState(3);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!subject || !image) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('image', image);
    formData.append('subject', subject);
    formData.append('count', count.toString());

    try {
      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || '분석 실패');
      setResult(data);

      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : '문제 분석 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const canGenerate = !!subject && !!image && !isLoading;

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-10 max-w-3xl">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-4 bg-white rounded-3xl px-8 py-5 shadow-md border border-gray-200">
            <span className="text-5xl">✏️</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight">
                변승아의 오답노트
              </h1>
              <p className="text-gray-400 font-medium text-sm mt-1">
                문제 사진 업로드 → AI 분석 → 유사 문제 자동 생성!
              </p>
            </div>
            <span className="text-5xl">📝</span>
          </div>
        </header>

        {/* Step 1: Subject */}
        <section className="bg-white rounded-2xl p-6 mb-4 shadow-sm border border-gray-200 card-hover">
          <div className="flex items-center gap-2 mb-5">
            <span className="bg-gray-800 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">1</span>
            <h2 className="text-lg font-bold text-gray-700">과목 선택</h2>
          </div>
          <SubjectSelector selected={subject} onSelect={setSubject} />
        </section>

        {/* Step 2: Image */}
        <section className="bg-white rounded-2xl p-6 mb-4 shadow-sm border border-gray-200 card-hover">
          <div className="flex items-center gap-2 mb-5">
            <span className="bg-gray-800 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">2</span>
            <h2 className="text-lg font-bold text-gray-700">문제 사진 업로드</h2>
          </div>
          <ImageUploader image={image} onImageChange={setImage} />
        </section>

        {/* Step 3: Count */}
        <section className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-200 card-hover">
          <div className="flex items-center gap-2 mb-5">
            <span className="bg-gray-800 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">3</span>
            <h2 className="text-lg font-bold text-gray-700">생성할 유사 문제 수 선택</h2>
          </div>
          <ProblemCountSelector count={count} onCountChange={setCount} />
        </section>

        {/* Missing inputs notice */}
        {(!subject || !image) && (
          <div className="text-center mb-4 text-sm text-gray-400 font-medium">
            {!subject && !image && '⬆️ 과목과 문제 사진을 선택해주세요'}
            {!subject && image && '⬆️ 과목을 선택해주세요'}
            {subject && !image && '⬆️ 문제 사진을 업로드해주세요'}
          </div>
        )}

        {/* Generate Button */}
        <div className="text-center mb-8">
          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className={`
              px-14 py-5 font-black text-xl rounded-full shadow-lg transition-all duration-200
              transform hover:scale-105 active:scale-95
              ${canGenerate
                ? 'bg-gray-800 text-white hover:bg-gray-700 hover:shadow-xl'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center gap-3">
                <span className="animate-spin inline-block">⏳</span>
                문제 생성 중...
              </span>
            ) : (
              '✏️ 문제 생성하기'
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 text-red-600 rounded-2xl p-5 mb-6 text-center font-medium shadow">
            ❌ {error}
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">
            <div className="text-7xl mb-4 animate-bounce">📖</div>
            <p className="text-gray-700 font-bold text-lg">AI가 문제를 분석하고 있어요...</p>
            <p className="text-gray-400 text-sm mt-2">잠시만 기다려주세요 (10~30초 소요)</p>
            <div className="flex justify-center gap-2 mt-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {result && !isLoading && (
          <div id="result-section">
            <div className="text-center mb-6">
              <span className="inline-block bg-gray-800 text-white font-bold px-6 py-2 rounded-full shadow text-lg">
                ✨ 분석 완료!
              </span>
            </div>
            <ResultDisplay result={result} count={count} />
          </div>
        )}
      </div>
    </div>
  );
}
