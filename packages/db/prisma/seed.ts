import { PrismaClient, SourceType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Demo Admin",
      role: "ADMIN",
    },
  });

  const channelProfiles = [
    {
      name: "이슈 한입",
      description: "뉴스와 이슈를 짧고 빠르게 브리핑하는 채널",
      contentTypes: [SourceType.NEWS],
      defaultCategories: ["사회", "경제", "국제"],
      tone: "fast_briefing",
      scriptStyle: "news_shorts",
      targetDurationSec: 45,
      videoTemplateKey: "breaking_news_card",
    },
    {
      name: "오늘의 책 한입",
      description: "전연령 도서 프리뷰 채널",
      contentTypes: [SourceType.BOOK],
      defaultCategories: ["소설", "에세이", "인문", "자기계발", "경제경영"],
      tone: "calm_preview",
      scriptStyle: "book_preview_all_ages",
      targetDurationSec: 45,
      videoTemplateKey: "soft_book_preview_card",
    },
    {
      name: "오늘 뭐 볼까",
      description: "영화와 드라마를 스포일러 없이 소개하는 채널",
      contentTypes: [SourceType.MOVIE, SourceType.DRAMA],
      defaultCategories: ["드라마", "스릴러", "로맨스", "코미디"],
      tone: "spoiler_free_recommendation",
      scriptStyle: "ott_preview",
      targetDurationSec: 50,
      videoTemplateKey: "cinematic_preview_card",
    },
  ];

  for (const profile of channelProfiles) {
    await prisma.channelProfile.upsert({
      where: {
        id: `${user.id}:${profile.name}`,
      },
      update: profile,
      create: {
        id: `${user.id}:${profile.name}`,
        userId: user.id,
        ...profile,
      },
    });
  }

  const book = await prisma.sourceItem.create({
    data: {
      sourceType: "BOOK",
      title: "생각의 지도",
      description: "동서양의 사고방식 차이를 흥미롭게 풀어낸 인문 교양서",
      thumbnailUrl: "https://example.com/book-cover.jpg",
      metadata: {
        isbn: "9780000000000",
        author: "리처드 니스벳",
        publisher: "김영사",
        publishedDate: "2024-01-01",
        category: "인문",
        themes: ["사고방식", "문화", "관점"],
        readingMood: ["지적인", "사색적인"],
        spoilerLevel: "none",
      },
    },
  });

  const bookChannel = await prisma.channelProfile.findFirstOrThrow({
    where: { userId: user.id, name: "오늘의 책 한입" },
  });

  await prisma.contentItem.create({
    data: {
      channelProfileId: bookChannel.id,
      sourceItemId: book.id,
      title: "오늘의 책 한입 - 생각의 지도",
      durationSec: 45,
    },
  });

  await prisma.videoTemplate.createMany({
    data: [
      {
        name: "Breaking News Card",
        key: "breaking_news_card",
        sourceType: "NEWS",
        layoutConfig: { format: "9:16", captionPosition: "bottom" },
        styleConfig: { accent: "#2563eb" },
      },
      {
        name: "Soft Book Preview Card",
        key: "soft_book_preview_card",
        sourceType: "BOOK",
        layoutConfig: { format: "9:16", captionPosition: "center" },
        styleConfig: { accent: "#7c3aed" },
      },
      {
        name: "Cinematic Preview Card",
        key: "cinematic_preview_card",
        sourceType: "MOVIE",
        layoutConfig: { format: "9:16", captionPosition: "bottom" },
        styleConfig: { accent: "#dc2626" },
      },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
