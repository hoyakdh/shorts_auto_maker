# 10. Codex 구현 가이드

## 추천 모노레포 구조

```txt
content-preview-cms/
  apps/
    web/
      app/
      components/
      lib/
      server/
      styles/
  packages/
    db/
      prisma/
      src/
    shared/
      src/
    ai/
      src/
    video/
      src/
  package.json
  pnpm-workspace.yaml
  turbo.json
  README.md
```

## 기술 스택 제안

### Frontend/Admin

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Hook Form
- Zod

### Backend

- Next.js Route Handlers
- Server Actions
- Prisma
- PostgreSQL

### AI

- OpenAI API 또는 호환 LLM
- SourceType별 프롬프트 템플릿

### TTS

- OpenAI TTS
- ElevenLabs
- Naver CLOVA Voice 등으로 확장 가능

### Video

초기:

- Remotion 추천

확장:

- FFmpeg
- 서버 렌더링 큐
- Cloud Run 또는 Lambda 렌더링

### Storage

- S3
- Cloudflare R2
- Supabase Storage

## 패키지 역할

### apps/web

관리자 CMS 앱입니다.

포함:

- 대시보드
- 채널 관리
- 소스 관리
- 콘텐츠 관리
- 대본 스튜디오
- TTS 스튜디오
- 영상 스튜디오

### packages/db

Prisma schema와 DB client를 관리합니다.

포함:

- Prisma schema
- migrations
- seed
- db client export

### packages/shared

공통 타입과 유틸을 관리합니다.

포함:

- SourceType 타입
- ContentStatus 타입
- metadata 타입
- validation schema

### packages/ai

AI 프롬프트와 대본 생성 로직을 관리합니다.

포함:

- generateScript
- prompt builders
- SourceType별 prompt template
- output parser

### packages/video

영상 템플릿과 렌더링 관련 로직을 관리합니다.

포함:

- template config
- render job helper
- caption layout helper

## Codex에게 줄 첫 작업 지시 예시

```txt
이 프로젝트는 다채널 콘텐츠 프리뷰 자동 제작 CMS입니다.
Next.js App Router + TypeScript + Prisma + PostgreSQL + Tailwind + shadcn/ui 기반으로 모노레포를 구성해주세요.

우선 다음을 구현해주세요.

1. pnpm workspace 기반 모노레포 구조
2. apps/web Next.js 앱
3. packages/db Prisma 패키지
4. packages/shared 공통 타입 패키지
5. Prisma schema 작성
6. ChannelProfile, SourceItem, ContentItem CRUD API
7. 기본 관리자 레이아웃
8. ChannelProfile 목록/생성 화면
9. SourceItem 목록/BOOK 등록 화면
10. ContentItem 목록 화면

콘텐츠 타입은 NEWS, BOOK, MOVIE, DRAMA만 지원합니다.
음악은 제외합니다.
```

## Codex 두 번째 작업 지시 예시

```txt
이제 AI 대본 생성 기능을 구현해주세요.

요구사항:

1. packages/ai에 generateScript 함수를 만듭니다.
2. SourceType별 프롬프트를 분리합니다.
3. BOOK 타입은 전연령 도서 프리뷰 대본으로 생성합니다.
4. 도서 대본은 본문 긴 인용, 과도한 요약, 결말/반전 스포일러를 금지합니다.
5. /api/content-items/[id]/generate-script Route Handler를 만듭니다.
6. 생성 결과를 ScriptVersion에 저장합니다.
7. ContentItem status를 SCRIPT_GENERATED로 변경합니다.
8. Script Studio 화면에서 대본을 확인하고 수정할 수 있게 합니다.
```

## Codex 세 번째 작업 지시 예시

```txt
TTS 생성 기능을 추가해주세요.

요구사항:

1. TtsAsset 모델을 사용합니다.
2. /api/content-items/[id]/generate-tts Route Handler를 만듭니다.
3. provider와 voice를 입력받습니다.
4. 생성된 audioUrl, durationSec을 저장합니다.
5. ContentItem status를 TTS_GENERATED로 변경합니다.
6. TTS Studio 화면에서 대본과 오디오 플레이어를 보여주세요.
```

## 구현 순서 추천

```txt
1. 프로젝트 세팅
2. DB schema 작성
3. seed 데이터 작성
4. ChannelProfile CRUD
5. SourceItem CRUD
6. ContentItem CRUD
7. AI 대본 생성
8. Script Studio
9. TTS 생성
10. VideoTemplate/VideoAsset 모델 연결
11. WorkflowJob 큐 구조
12. Upload Manager
```

## 초기 seed 데이터 예시

```ts
const channelProfiles = [
  {
    name: "이슈 한입",
    contentTypes: ["NEWS"],
    defaultCategories: ["사회", "경제", "국제"],
    tone: "fast_briefing",
    scriptStyle: "news_shorts",
    targetDurationSec: 45,
    videoTemplateKey: "breaking_news_card",
  },
  {
    name: "오늘의 책 한입",
    contentTypes: ["BOOK"],
    defaultCategories: ["소설", "에세이", "인문", "자기계발", "경제경영"],
    tone: "calm_preview",
    scriptStyle: "book_preview_all_ages",
    targetDurationSec: 45,
    videoTemplateKey: "soft_book_preview_card",
  },
  {
    name: "오늘 뭐 볼까",
    contentTypes: ["MOVIE", "DRAMA"],
    defaultCategories: ["드라마", "스릴러", "로맨스", "코미디"],
    tone: "spoiler_free_recommendation",
    scriptStyle: "ott_preview",
    targetDurationSec: 50,
    videoTemplateKey: "cinematic_preview_card",
  },
];
```
