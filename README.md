# 다채널 콘텐츠 프리뷰 자동 제작 CMS

뉴스, 도서, 영화, 드라마 콘텐츠를 수집 또는 수동 등록하고, AI 대본 생성, TTS 생성, 영상 템플릿 합성, YouTube 업로드까지 자동화하는 관리자용 CMS 프로젝트입니다.

## 프로젝트 목표

초기 목표는 뉴스 쇼츠 자동 제작 시스템이지만, 구조를 확장 가능하게 설계하여 추후 도서 프리뷰, 영화 프리뷰, 드라마 프리뷰까지 다채널로 운영할 수 있는 플랫폼을 구축합니다.

## 지원 콘텐츠 타입

```ts
type SourceType = "NEWS" | "BOOK" | "MOVIE" | "DRAMA";
```

| 타입 | 설명 |
|---|---|
| NEWS | 뉴스/이슈 기반 쇼츠 콘텐츠 |
| BOOK | 전연령 도서 프리뷰 콘텐츠 |
| MOVIE | 영화 프리뷰 콘텐츠 |
| DRAMA | 드라마/시리즈 프리뷰 콘텐츠 |

## 제외 범위

음악 프리뷰는 초기 범위에서 제외합니다.

이유:

- 음원 저작권 이슈
- 플랫폼 API 제약
- 음원 미리듣기/사용권 처리 복잡도
- 초기 MVP 범위 과확장 방지

## 추천 MVP 범위

### 1차 MVP

- 뉴스 콘텐츠 수집
- 뉴스 카테고리 선택
- 채널 프로필 관리
- AI 대본 생성
- TTS 생성
- 영상 템플릿 기반 자동 제작
- YouTube 업로드 준비
- 전연령 도서 프리뷰 수동 등록

### 2차 확장

- 영화/드라마 프리뷰
- OTT 플랫폼 정보 관리
- 스포일러 방지 프리뷰 모드

### 3차 확장

- 다채널 자동 운영
- 예약 업로드
- 성과 분석
- 채널별 자동 최적화

## 문서 구성

```txt
README.md
01-project-overview.md
02-domain-model.md
03-database-schema-prisma.md
04-feature-spec.md
05-workflow.md
06-api-design.md
07-ai-prompt-spec.md
08-admin-ui-pages.md
09-mvp-roadmap.md
10-codex-implementation-guide.md
```
