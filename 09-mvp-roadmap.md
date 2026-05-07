# 09. MVP 로드맵

## Phase 0. 프로젝트 세팅

목표:

- 모노레포 구조 생성
- DB/ORM 설정
- 기본 관리자 UI 뼈대 생성

작업:

- Next.js 앱 생성
- TypeScript 설정
- Tailwind CSS 설정
- Prisma 설정
- PostgreSQL 연결
- 기본 Layout 구성
- 인증 구조 결정

## Phase 1. 핵심 데이터 모델

목표:

- ChannelProfile
- SourceItem
- ContentItem
- ScriptVersion
- WorkflowJob

작업:

- Prisma schema 작성
- migration 생성
- seed 데이터 작성
- CRUD API 작성
- 관리자 목록/상세 UI 작성

## Phase 2. 채널 프로필 관리

목표:

관리자가 채널별 콘텐츠 타입과 톤을 설정할 수 있게 합니다.

작업:

- 채널 목록
- 채널 생성
- 채널 수정
- 콘텐츠 타입 선택
- 기본 카테고리 설정
- 기본 영상 길이 설정

## Phase 3. SourceItem 등록

목표:

뉴스와 도서 소스를 등록할 수 있게 합니다.

작업:

- SourceItem 목록
- NEWS 수동 등록
- BOOK 수동 등록
- metadata JSON 저장
- SourceItem에서 ContentItem 생성

## Phase 4. AI 대본 생성

목표:

ContentItem 기준으로 AI 대본을 생성합니다.

작업:

- generate-script API 작성
- SourceType별 프롬프트 분기
- ScriptVersion 저장
- ContentItem status 업데이트
- Script Studio UI 작성

## Phase 5. TTS 생성

목표:

대본을 음성으로 변환합니다.

작업:

- TTS provider 연동
- generate-tts API 작성
- TtsAsset 저장
- 오디오 미리듣기 UI

## Phase 6. 영상 렌더링

목표:

대본, 음성, 이미지, 템플릿을 조합하여 쇼츠 영상을 생성합니다.

작업:

- VideoTemplate 모델 사용
- render-video API 작성
- WorkflowJob 기반 상태 관리
- 렌더링 결과 VideoAsset 저장

## Phase 7. YouTube 업로드 준비

목표:

업로드용 제목, 설명, 해시태그, 썸네일을 관리합니다.

작업:

- Upload Manager UI
- 업로드 메타데이터 생성
- YouTube API 연동 준비
- 업로드 상태 저장

## Phase 8. 비용/로그 관리

목표:

AI/TTS/영상 렌더링 비용을 추적합니다.

작업:

- UsageLog 저장
- 대시보드 비용 요약
- 작업별 비용 표시

## MVP 우선순위

### 반드시 구현

- ChannelProfile CRUD
- SourceItem CRUD
- ContentItem CRUD
- AI 대본 생성
- ScriptVersion 저장
- BOOK 수동 등록
- NEWS 수동 등록

### 나중에 구현 가능

- 뉴스 자동 수집
- YouTube 자동 업로드
- 영상 렌더링 자동화
- 다채널 예약 운영
- 성과 분석
