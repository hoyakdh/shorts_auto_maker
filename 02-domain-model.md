# 02. 도메인 모델 설계

## 핵심 도메인

```txt
User
ChannelProfile
SourceItem
ContentItem
ScriptVersion
TtsAsset
VideoTemplate
VideoAsset
WorkflowJob
UploadTarget
UsageLog
```

## User

관리자 또는 운영자 계정입니다.

주요 필드:

- id
- email
- name
- role
- createdAt
- updatedAt

## ChannelProfile

운영 채널별 설정입니다.

예시:

```json
{
  "name": "이슈 한입",
  "contentTypes": ["NEWS"],
  "defaultCategories": ["사회", "경제", "국제"],
  "tone": "fast_briefing",
  "scriptStyle": "news_shorts",
  "targetDurationSec": 45,
  "videoTemplate": "breaking_news_card"
}
```

도서 채널 예시:

```json
{
  "name": "오늘의 책 한입",
  "contentTypes": ["BOOK"],
  "defaultCategories": ["소설", "에세이", "인문", "자기계발", "경제경영"],
  "tone": "calm_preview",
  "scriptStyle": "book_preview_all_ages",
  "targetDurationSec": 45,
  "videoTemplate": "soft_book_preview_card"
}
```

영화/드라마 채널 예시:

```json
{
  "name": "오늘 뭐 볼까",
  "contentTypes": ["MOVIE", "DRAMA"],
  "defaultCategories": ["드라마", "스릴러", "로맨스", "코미디"],
  "tone": "spoiler_free_recommendation",
  "scriptStyle": "ott_preview",
  "targetDurationSec": 50,
  "videoTemplate": "cinematic_preview_card"
}
```

## SourceItem

뉴스 기사, 책, 영화, 드라마 등 원본 소스입니다.

SourceItem은 자동 수집된 데이터 또는 관리자가 수동 입력한 데이터가 될 수 있습니다.

공통 필드:

- id
- sourceType
- title
- description
- sourceUrl
- thumbnailUrl
- publishedAt
- metadata
- createdAt
- updatedAt

### SourceType

```ts
type SourceType = "NEWS" | "BOOK" | "MOVIE" | "DRAMA";
```

### BOOK metadata 예시

```json
{
  "isbn": "9780000000000",
  "author": "저자명",
  "publisher": "출판사",
  "publishedDate": "2025-01-01",
  "category": "에세이",
  "themes": ["삶", "회복", "관계"],
  "pageCount": 256,
  "readingMood": ["차분한", "따뜻한", "사색적인"],
  "spoilerLevel": "none"
}
```

### MOVIE metadata 예시

```json
{
  "director": "감독명",
  "genre": "드라마",
  "releaseYear": 2024,
  "runtime": 112,
  "platform": "Netflix",
  "previewMode": "spoiler_free"
}
```

### DRAMA metadata 예시

```json
{
  "genre": "스릴러",
  "seasonCount": 1,
  "episodeCount": 8,
  "platform": "TVING",
  "previewMode": "spoiler_free"
}
```

## ContentItem

실제로 제작되는 콘텐츠 단위입니다.

하나의 SourceItem에서 여러 ContentItem이 생성될 수 있습니다.

예:

- 쇼츠 30초 버전
- 쇼츠 60초 버전
- 차분한 톤 버전
- 강한 후킹 버전

주요 필드:

- id
- channelProfileId
- sourceItemId
- title
- status
- script
- durationSec
- createdAt
- updatedAt

## ScriptVersion

AI가 생성한 대본 버전 기록입니다.

대본은 여러 번 재생성하거나 수정될 수 있으므로 버전 관리가 필요합니다.

주요 필드:

- id
- contentItemId
- version
- scriptText
- prompt
- model
- createdAt

## TtsAsset

TTS로 생성된 음성 파일입니다.

주요 필드:

- id
- contentItemId
- provider
- voice
- audioUrl
- durationSec
- createdAt

## VideoTemplate

영상 제작 템플릿입니다.

주요 필드:

- id
- name
- sourceType
- layoutConfig
- styleConfig
- createdAt
- updatedAt

## VideoAsset

생성된 영상 파일입니다.

주요 필드:

- id
- contentItemId
- templateId
- videoUrl
- thumbnailUrl
- durationSec
- status
- createdAt

## WorkflowJob

비동기 작업 상태입니다.

예:

- 수집 작업
- 대본 생성 작업
- TTS 생성 작업
- 영상 렌더링 작업
- 업로드 작업

주요 필드:

- id
- type
- status
- input
- output
- error
- startedAt
- finishedAt
- createdAt

## UploadTarget

업로드 대상 플랫폼입니다.

초기 대상:

- YouTube Shorts

확장 대상:

- Instagram Reels
- TikTok
- Naver Clip

## UsageLog

비용 추적 및 사용량 분석을 위한 로그입니다.

주요 필드:

- id
- userId
- contentItemId
- action
- provider
- tokenUsage
- cost
- createdAt
