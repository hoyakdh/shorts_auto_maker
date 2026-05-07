# 06. API 설계 초안

## API 기본 원칙

- Next.js App Router 기준으로 설계합니다.
- 서버 액션 또는 Route Handler를 사용할 수 있습니다.
- 관리자 CMS이므로 인증이 필요합니다.
- 긴 작업은 WorkflowJob으로 분리합니다.

## ChannelProfile API

### 채널 목록 조회

```http
GET /api/channel-profiles
```

### 채널 생성

```http
POST /api/channel-profiles
```

Request:

```json
{
  "name": "오늘의 책 한입",
  "description": "전연령 도서 프리뷰 채널",
  "contentTypes": ["BOOK"],
  "defaultCategories": ["소설", "에세이", "인문"],
  "tone": "calm_preview",
  "scriptStyle": "book_preview_all_ages",
  "targetDurationSec": 45,
  "videoTemplateKey": "soft_book_preview_card"
}
```

### 채널 수정

```http
PATCH /api/channel-profiles/:id
```

### 채널 삭제 또는 비활성화

```http
DELETE /api/channel-profiles/:id
```

## SourceItem API

### 소스 목록 조회

```http
GET /api/source-items?sourceType=BOOK
```

### 소스 수동 등록

```http
POST /api/source-items
```

BOOK Request:

```json
{
  "sourceType": "BOOK",
  "title": "책 제목",
  "description": "관리자가 입력한 책 소개 메모",
  "thumbnailUrl": "https://example.com/book-cover.jpg",
  "metadata": {
    "isbn": "9780000000000",
    "author": "저자명",
    "publisher": "출판사",
    "publishedDate": "2025-01-01",
    "category": "에세이",
    "themes": ["삶", "회복"],
    "readingMood": ["차분한", "따뜻한"],
    "spoilerLevel": "none"
  }
}
```

NEWS Request:

```json
{
  "sourceType": "NEWS",
  "title": "뉴스 제목",
  "description": "뉴스 요약",
  "sourceUrl": "https://example.com/news/1",
  "thumbnailUrl": "https://example.com/news.jpg",
  "publishedAt": "2026-05-07T09:00:00.000Z",
  "metadata": {
    "category": "경제",
    "publisher": "언론사명",
    "keywords": ["금리", "환율"]
  }
}
```

## ContentItem API

### 콘텐츠 생성

```http
POST /api/content-items
```

Request:

```json
{
  "channelProfileId": "channel_id",
  "sourceItemId": "source_id",
  "title": "오늘의 책 한입 - 책 제목"
}
```

### 콘텐츠 목록 조회

```http
GET /api/content-items?status=DRAFT
```

### 콘텐츠 상세 조회

```http
GET /api/content-items/:id
```

### 콘텐츠 수정

```http
PATCH /api/content-items/:id
```

## AI Script API

### 대본 생성

```http
POST /api/content-items/:id/generate-script
```

Request:

```json
{
  "model": "gpt-4.1-mini",
  "regenerate": false
}
```

Response:

```json
{
  "contentItemId": "content_id",
  "scriptVersionId": "script_version_id",
  "scriptText": "생성된 대본"
}
```

## TTS API

### TTS 생성

```http
POST /api/content-items/:id/generate-tts
```

Request:

```json
{
  "provider": "openai",
  "voice": "alloy",
  "speed": 1.0
}
```

## Video API

### 영상 렌더링 요청

```http
POST /api/content-items/:id/render-video
```

Request:

```json
{
  "templateKey": "soft_book_preview_card"
}
```

Response:

```json
{
  "workflowJobId": "job_id",
  "status": "PENDING"
}
```

## WorkflowJob API

### 작업 상태 조회

```http
GET /api/workflow-jobs/:id
```

Response:

```json
{
  "id": "job_id",
  "type": "RENDER_VIDEO",
  "status": "RUNNING",
  "input": {},
  "output": null,
  "error": null
}
```
