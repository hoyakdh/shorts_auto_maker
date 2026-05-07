# 05. 워크플로우 설계

## 전체 워크플로우

```txt
1. 채널 프로필 선택
2. 콘텐츠 타입 선택
3. 카테고리/키워드 선택
4. 소스 수집 또는 수동 등록
5. SourceItem 생성
6. ContentItem 생성
7. AI 대본 생성
8. 관리자 검수/수정
9. TTS 생성
10. 영상 템플릿 선택
11. 영상 렌더링
12. 업로드 준비
13. YouTube 업로드 또는 예약
14. 결과 저장
```

## NEWS 워크플로우

```txt
채널 선택
  ↓
NEWS 타입 선택
  ↓
정치/경제/사회/연예/스포츠 등 카테고리 선택
  ↓
RSS/API/크롤링으로 기사 수집
  ↓
중복 기사 제거
  ↓
중요도 또는 최신순 정렬
  ↓
관리자가 기사 선택
  ↓
AI 뉴스 쇼츠 대본 생성
  ↓
검수
  ↓
TTS
  ↓
영상 생성
  ↓
업로드
```

## BOOK 워크플로우

```txt
채널 선택
  ↓
BOOK 타입 선택
  ↓
책 정보 수동 등록
  ↓
책 제목/저자/출판사/ISBN/카테고리 입력
  ↓
관리자 추천 포인트 입력
  ↓
AI 전연령 도서 프리뷰 대본 생성
  ↓
스포일러 여부 확인
  ↓
검수
  ↓
TTS
  ↓
영상 생성
  ↓
업로드
```

## MOVIE 워크플로우

```txt
채널 선택
  ↓
MOVIE 타입 선택
  ↓
영화 정보 등록
  ↓
장르/감독/배우/플랫폼/개봉연도 입력
  ↓
스포일러 없는 프리뷰 대본 생성
  ↓
검수
  ↓
TTS
  ↓
시네마틱 템플릿 영상 생성
  ↓
업로드
```

## DRAMA 워크플로우

```txt
채널 선택
  ↓
DRAMA 타입 선택
  ↓
드라마 정보 등록
  ↓
장르/플랫폼/시즌/회차 정보 입력
  ↓
스포일러 없는 프리뷰 대본 생성
  ↓
검수
  ↓
TTS
  ↓
영상 생성
  ↓
업로드
```

## WorkflowJob 상태 흐름

```txt
PENDING
  ↓
RUNNING
  ↓
SUCCESS 또는 FAILED
```

취소 시:

```txt
PENDING 또는 RUNNING
  ↓
CANCELED
```

## 작업 타입

```ts
type WorkflowJobType =
  | "COLLECT_SOURCE"
  | "GENERATE_SCRIPT"
  | "GENERATE_TTS"
  | "RENDER_VIDEO"
  | "UPLOAD_VIDEO";
```
