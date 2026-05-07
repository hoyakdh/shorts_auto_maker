# 08. 관리자 UI 페이지 설계

## 전체 메뉴 구조

```txt
Dashboard
Channel Profiles
Source Items
Content Items
Script Studio
TTS Studio
Video Studio
Upload Manager
Workflow Jobs
Usage Logs
Settings
```

## 1. Dashboard

### 표시 정보

- 오늘 생성된 콘텐츠 수
- 업로드 대기 콘텐츠 수
- 실패한 작업 수
- 최근 생성 콘텐츠
- 최근 WorkflowJob
- 예상 비용

## 2. Channel Profiles

### 목록 화면

컬럼:

- 채널명
- 콘텐츠 타입
- 기본 카테고리
- 톤
- 목표 길이
- 활성 여부
- 수정 버튼

### 생성/수정 화면

입력:

- 채널명
- 설명
- 콘텐츠 타입 체크박스
- 기본 카테고리
- 제외 카테고리
- 톤
- 대본 스타일
- 목표 길이
- 기본 영상 템플릿

## 3. Source Items

### 목록 화면

필터:

- SourceType
- 카테고리
- 등록 방식
- 날짜

컬럼:

- 제목
- 타입
- 카테고리
- 출처
- 등록일
- 콘텐츠 생성 버튼

### BOOK 등록 화면

입력:

- 책 제목
- 저자
- 출판사
- ISBN
- 출간일
- 카테고리
- 테마
- 독서 분위기
- 소개 메모
- 추천 포인트
- 표지 이미지
- 스포일러 레벨

## 4. Content Items

### 목록 화면

필터:

- 상태
- 채널
- 콘텐츠 타입
- 생성일

컬럼:

- 제목
- 채널
- 타입
- 상태
- 생성일
- 작업 버튼

작업 버튼:

- 대본 생성
- TTS 생성
- 영상 렌더링
- 업로드 준비

## 5. Script Studio

### 목적

AI 대본을 생성하고 수정하는 화면입니다.

### 구성

왼쪽:

- SourceItem 정보
- ChannelProfile 정보
- 메타데이터

오른쪽:

- 생성된 대본
- 재생성 버튼
- 저장 버튼
- 승인 버튼

## 6. TTS Studio

### 구성

- 대본 미리보기
- 음성 선택
- 속도 선택
- TTS 생성 버튼
- 오디오 플레이어
- 재생성 버튼

## 7. Video Studio

### 구성

- 콘텐츠 정보
- TTS 오디오
- 템플릿 선택
- 미리보기
- 렌더링 버튼
- 렌더링 상태

## 8. Upload Manager

### 구성

- 제목
- 설명
- 해시태그
- 썸네일
- 영상 파일
- 업로드 대상
- 예약 시간
- 업로드 버튼

## 9. Workflow Jobs

### 표시 정보

- 작업 타입
- 상태
- 시작 시간
- 완료 시간
- 에러 메시지
- 재시도 버튼

## 10. Usage Logs

### 표시 정보

- 작업 종류
- 제공자
- 사용량
- 비용
- 생성일
