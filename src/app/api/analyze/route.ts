import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const imageFile = formData.get('image') as File | null;
    const subject = formData.get('subject') as string;
    const count = parseInt(formData.get('count') as string, 10) || 3;

    if (!imageFile || !subject) {
      return NextResponse.json({ error: '과목과 이미지를 모두 제공해주세요.' }, { status: 400 });
    }

    const arrayBuffer = await imageFile.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    const mimeType = imageFile.type || 'image/jpeg';

    const math2Curriculum = `
[중학교 2학년 수학 교육과정]
📘 1학기
1. 수와 식
  - 유리수와 순환소수: 유한소수, 무한소수, 순환소수를 분수로 나타내는 방법
  - 식의 계산: 지수법칙, 단항식과 다항식의 계산
2. 방정식과 부등식
  - 일차부등식: 부등식의 성질과 풀이, 활용
  - 연립일차방정식: 미지수가 2개인 연립방정식의 풀이법 (가감법, 대입법)
3. 함수
  - 일차함수와 그래프: 일차함수의 뜻, 그래프의 성질 및 활용
  - 일차함수와 일차방정식의 관계

📙 2학기
1. 도형의 성질
  - 삼각형의 성질: 이등변삼각형, 직각삼각형의 합동, 삼각형의 외심과 내심
  - 사각형의 성질: 평행사변형, 여러 가지 사각형의 성질
2. 도형의 닮음
  - 도형의 닮음: 닮은 도형의 성질과 합동 조건
  - 닮음의 활용: 평행선과 선분의 길이의 비, 삼각형의 무게중심
3. 확률
  - 경우의 수: 사건과 경우의 수, 합의 법칙과 곱의 법칙
  - 확률: 확률의 뜻과 기본 성질, 확률의 계산
`;

    const prompt = `당신은 중학교 ${subject} 과목 전문 교육 AI입니다.
업로드된 문제 이미지를 꼼꼼히 분석하고 아래 JSON 형식으로만 응답하세요.
마크다운 코드블록(triple backtick)이나 다른 텍스트 없이 순수 JSON만 응답하세요.
${subject === '수학' ? `\n아래 중학교 2학년 수학 교육과정을 참고하여, 업로드된 문제가 속하는 단원을 정확히 파악하고 해당 단원의 개념과 유형에 맞는 문제를 생성하세요:\n${math2Curriculum}` : ''}

{
  "topic": "문제의 주제/단원명 (예: 연립방정식, 일차함수와 그래프, 이등변삼각형의 성질 등)",
  "topicAnalysis": "이 문제가 다루는 주제에 대한 상세한 분석 내용 (3~4문장, 핵심 포인트 포함)",
  "relatedConcepts": [
    { "concept": "개념명", "explanation": "개념에 대한 설명 (2~3문장)" }
  ],
  "unitSummary": "관련 단원의 중점 개념을 요약한 내용 (5~6문장, 시험에 자주 나오는 핵심 포인트 위주)",
  "similarProblems": [
    {
      "question": "업로드된 문제와 유사한 새 문제 (객관식 또는 단답형)",
      "choices": ["①선택지1", "②선택지2", "③선택지3", "④선택지4", "⑤선택지5"],
      "answer": "정답",
      "explanation": "왜 이 답인지 설명 (2~3문장)"
    }
  ],
  "fillInBlanks": [
    {
      "question": "중점 개념을 활용한 빈칸 문제. 빈칸은 ___로 표시.",
      "answer": "빈칸 정답",
      "hint": "빈칸을 채울 힌트 (너무 직접적이지 않게)"
    }
  ]
}

규칙:
- similarProblems는 정확히 ${count}개 생성 (객관식 문제는 5지선다형으로, choices 배열 필수)
- fillInBlanks는 정확히 10개 생성
- 모든 문제는 업로드된 문제의 주제와 단원에 맞게 생성
- 중학교 2학년 수준에 적합한 난이도
- 한국어로 작성 (영어 과목 문제의 경우 영어 포함 가능)
${subject === '수학' ? `
수학 도형/그래프 규칙:
- 원본 문제에 기하 도형 그림이 있으면: 각 similarProblem에 figureData 필드를 추가하세요.
  figureData 형식:
  {
    "vertices": [{"id":"A","x":10,"y":90},{"id":"B","x":90,"y":90},{"id":"C","x":90,"y":10},{"id":"D","x":10,"y":10}],
    "polygons": [["A","B","C","D"]],
    "lines": [["D","E"],["D","F"],["E","F"]],
    "rightAngles": ["A","B"],
    "angleLabels": [{"near":"D","label":"20°"},{"near":"E","label":"?"}],
    "sideLabels": [{"from":"A","to":"B","label":"6"}]
  }
  좌표는 0~100 범위, y가 클수록 아래(화면 기준). 꼭짓점 id는 알파벳 대문자.
  polygons는 주 도형의 꼭짓점 순서 배열, lines는 추가 선분.

- 원본 문제에 좌표평면 그래프가 있으면: 각 similarProblem에 graphData 필드를 추가하세요.
  graphData 형식:
  {
    "xRange": [-5, 5],
    "yRange": [-8, 8],
    "lines": [{"slope": 2, "intercept": -1, "color": "blue", "label": "y=2x-1"}],
    "points": [{"x": 0.5, "y": 0, "label": ""}]
  }
  color는 "blue","red","green","purple","orange" 중 하나.

- 기하 도형도 그래프도 없는 문제는 figureData와 graphData 모두 추가하지 마세요.
` : ''}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64}`, detail: 'high' },
            },
            { type: 'text', text: prompt },
          ],
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || '';
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: 'AI 응답 파싱에 실패했습니다. 다시 시도해주세요.' }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : '알 수 없는 오류';
    return NextResponse.json({ error: `분석 중 오류 발생: ${message}` }, { status: 500 });
  }
}
