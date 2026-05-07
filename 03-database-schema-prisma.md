# 03. Prisma 데이터베이스 스키마 초안

## Prisma enum

```prisma
enum Role {
  ADMIN
  OPERATOR
}

enum SourceType {
  NEWS
  BOOK
  MOVIE
  DRAMA
}

enum ContentStatus {
  DRAFT
  SCRIPT_GENERATED
  SCRIPT_APPROVED
  TTS_GENERATED
  VIDEO_RENDERED
  UPLOAD_READY
  UPLOADED
  FAILED
}

enum WorkflowJobType {
  COLLECT_SOURCE
  GENERATE_SCRIPT
  GENERATE_TTS
  RENDER_VIDEO
  UPLOAD_VIDEO
}

enum WorkflowJobStatus {
  PENDING
  RUNNING
  SUCCESS
  FAILED
  CANCELED
}
```

## Prisma schema 초안

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  role      Role     @default(OPERATOR)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  channelProfiles ChannelProfile[]
  usageLogs       UsageLog[]
}

model ChannelProfile {
  id                String   @id @default(cuid())
  userId            String
  name              String
  description       String?
  contentTypes      SourceType[]
  defaultCategories String[]
  tone              String
  scriptStyle       String
  targetDurationSec Int      @default(45)
  videoTemplateKey  String?
  isActive          Boolean  @default(true)
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  user         User          @relation(fields: [userId], references: [id])
  contentItems ContentItem[]
}

model SourceItem {
  id          String     @id @default(cuid())
  sourceType  SourceType
  title       String
  description String?
  sourceUrl   String?
  thumbnailUrl String?
  publishedAt DateTime?
  metadata    Json?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  contentItems ContentItem[]

  @@index([sourceType])
  @@index([publishedAt])
}

model ContentItem {
  id               String        @id @default(cuid())
  channelProfileId String
  sourceItemId     String
  title            String
  status           ContentStatus @default(DRAFT)
  script           String?
  durationSec      Int?
  createdAt        DateTime      @default(now())
  updatedAt        DateTime      @updatedAt

  channelProfile ChannelProfile @relation(fields: [channelProfileId], references: [id])
  sourceItem     SourceItem     @relation(fields: [sourceItemId], references: [id])
  scriptVersions ScriptVersion[]
  ttsAssets      TtsAsset[]
  videoAssets    VideoAsset[]
  usageLogs      UsageLog[]

  @@index([status])
}

model ScriptVersion {
  id            String   @id @default(cuid())
  contentItemId String
  version       Int
  scriptText    String
  prompt        String?
  model         String?
  createdAt     DateTime @default(now())

  contentItem ContentItem @relation(fields: [contentItemId], references: [id])

  @@unique([contentItemId, version])
}

model TtsAsset {
  id            String   @id @default(cuid())
  contentItemId String
  provider      String
  voice         String
  audioUrl      String
  durationSec   Int?
  createdAt     DateTime @default(now())

  contentItem ContentItem @relation(fields: [contentItemId], references: [id])
}

model VideoTemplate {
  id           String     @id @default(cuid())
  name         String
  sourceType   SourceType
  key          String     @unique
  layoutConfig Json
  styleConfig  Json?
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  videoAssets VideoAsset[]
}

model VideoAsset {
  id            String   @id @default(cuid())
  contentItemId String
  templateId    String
  videoUrl      String
  thumbnailUrl  String?
  durationSec   Int?
  status        String   @default("CREATED")
  createdAt     DateTime @default(now())

  contentItem ContentItem   @relation(fields: [contentItemId], references: [id])
  template    VideoTemplate @relation(fields: [templateId], references: [id])
}

model WorkflowJob {
  id         String            @id @default(cuid())
  type       WorkflowJobType
  status     WorkflowJobStatus @default(PENDING)
  input      Json?
  output     Json?
  error      String?
  startedAt  DateTime?
  finishedAt DateTime?
  createdAt  DateTime          @default(now())
  updatedAt  DateTime          @updatedAt

  @@index([type])
  @@index([status])
}

model UploadTarget {
  id        String   @id @default(cuid())
  name      String
  platform  String
  config    Json?
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model UsageLog {
  id            String   @id @default(cuid())
  userId        String?
  contentItemId String?
  action        String
  provider      String?
  tokenUsage    Json?
  cost          Decimal? @db.Decimal(10, 4)
  createdAt     DateTime @default(now())

  user        User?        @relation(fields: [userId], references: [id])
  contentItem ContentItem? @relation(fields: [contentItemId], references: [id])

  @@index([action])
  @@index([createdAt])
}
```

## 주의 사항

- `metadata`는 콘텐츠 타입별 확장을 위해 `Json`으로 둡니다.
- `ScriptVersion`은 AI 대본 재생성/수정 이력을 보존합니다.
- `WorkflowJob`은 영상 렌더링, TTS 생성 같은 오래 걸리는 작업을 관리합니다.
- 실제 운영에서는 파일 저장소로 S3, Cloudflare R2, Supabase Storage 등을 사용할 수 있습니다.
