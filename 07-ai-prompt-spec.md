# 07. AI 대본 생성 프롬프트 명세

## 공통 입력 데이터

```ts
type GenerateScriptInput = {
  sourceType: "NEWS" | "BOOK" | "MOVIE" | "DRAMA";
  sourceTitle: string;
  sourceDescription?: string;
  metadata?: Record<string, unknown>;
  channelName: string;
  tone: string;
  scriptStyle: string;
  targetDurationSec: number;
};
```

## 공통 출력 형식

```json
{
  "title": "영상 제목",
  "hook": "첫 문장",
  "script": "전체 대본",
  "caption": "업로드 설명문",
  "hashtags": ["#해시태그1", "#해시태그2"],
  "warnings": []
}
```

## NEWS 대본 구조

```txt
Hook
- 가장 중요한 이슈를 짧게 제시

Context
- 무슨 일이 있었는지 설명

Why It Matters
- 왜 중요한지 설명

Current Status
- 현재 상황

Closing
- 한 줄 정리
```

## BOOK 대본 구조

```txt
Hook
- 이 책을 읽고 싶게 만드는 첫 문장

Book Info
- 제목, 저자, 장르

Preview
- 책이 다루는 주제와 분위기
- 핵심 결말이나 반전은 말하지 않음

Why Read
- 이 책이 끌리는 이유
- 어떤 순간에 읽기 좋은지

Recommend
- 어떤 취향의 독자에게 맞는지

Closing
- 한 줄 저장/추천 멘트
```

## BOOK 프롬프트 예시

```txt
너는 전연령 도서 프리뷰 쇼츠 대본 작가다.

목표:
- 책을 과도하게 요약하지 않고, 읽고 싶게 만드는 프리뷰 대본을 작성한다.
- 결말, 반전, 핵심 전개를 스포일러하지 않는다.
- 출판사 소개문이나 책 본문을 그대로 복사하지 않는다.
- 45초 내외의 쇼츠 영상에 적합한 짧은 문장으로 작성한다.

입력 정보:
- 채널명: {{channelName}}
- 톤: {{tone}}
- 대본 스타일: {{scriptStyle}}
- 목표 길이: {{targetDurationSec}}초
- 책 제목: {{sourceTitle}}
- 책 설명/메모: {{sourceDescription}}
- 메타데이터: {{metadata}}

출력 형식:
JSON으로만 응답한다.
{
  "title": "",
  "hook": "",
  "script": "",
  "caption": "",
  "hashtags": [],
  "warnings": []
}
```

## BOOK 대본 예시

```txt
“요즘 생각이 너무 많다면, 이 책은 잠깐 멈춰 서게 만드는 책입니다.”

오늘 소개할 책은 ○○○입니다.
이 책은 단순한 자기계발서라기보다,
삶의 속도를 다시 돌아보게 만드는 에세이에 가깝습니다.

화려한 답을 주기보다는,
지금 내가 놓치고 있던 질문을 조용히 꺼내 보여줍니다.

빠르게 변하는 일상 속에서
나만의 기준을 다시 세우고 싶은 분께 추천합니다.

오늘의 책 한입,
○○○이었습니다.
```

## MOVIE/DRAMA 대본 구조

```txt
Hook
- 이 작품을 보고 싶게 만드는 첫 문장

Basic Info
- 제목, 장르, 플랫폼

Mood Preview
- 작품의 분위기와 매력

Why Watch
- 추천 포인트

Recommend
- 어떤 취향의 사람에게 맞는지

Closing
- 오늘 뭐 볼까 식의 마무리
```

## 스포일러 방지 규칙

```txt
금지:
- 결말 설명
- 반전 공개
- 범인/최종 빌런 공개
- 마지막 회 핵심 전개 공개
- 작품의 핵심 장치를 지나치게 구체적으로 설명

허용:
- 공식 줄거리 수준의 소개
- 장르와 분위기 설명
- 배우/감독/플랫폼 정보
- 초반 설정 중심의 설명
- 감상 포인트
```

## NEWS 주의 사항

```txt
- 확인되지 않은 사실을 단정하지 않는다.
- 자극적 표현을 피한다.
- 정치/사회 이슈는 중립적으로 작성한다.
- 원문 기사를 그대로 베끼지 않는다.
- 날짜와 출처 정보를 보존한다.
```
