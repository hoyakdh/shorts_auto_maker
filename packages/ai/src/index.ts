import type { GeneratedScript, GenerateScriptInput, SourceType } from "@shorts/shared";

type PromptBuildResult = {
  prompt: string;
  structure: string[];
  rules: string[];
};

const sourceLabels: Record<SourceType, string> = {
  NEWS: "뉴스",
  BOOK: "도서",
  MOVIE: "영화",
  DRAMA: "드라마",
};

export function buildScriptPrompt(input: GenerateScriptInput): string {
  const result = buildPromptParts(input);

  return [
    `너는 ${sourceLabels[input.sourceType]} 쇼츠 프리뷰 대본 작가다.`,
    "",
    "목표:",
    `- ${input.targetDurationSec}초 내외의 쇼츠 영상에 적합한 짧은 문장으로 작성한다.`,
    "- 도입부 후킹을 포함한다.",
    "- 관리자가 검수하기 쉬운 JSON으로만 응답한다.",
    "",
    "콘텐츠 구조:",
    ...result.structure.map((line) => `- ${line}`),
    "",
    "제한 규칙:",
    ...result.rules.map((line) => `- ${line}`),
    "",
    "입력 정보:",
    `- 채널명: ${input.channelName}`,
    `- 톤: ${input.tone}`,
    `- 대본 스타일: ${input.scriptStyle}`,
    `- 제목: ${input.sourceTitle}`,
    `- 설명/메모: ${input.sourceDescription ?? ""}`,
    `- 메타데이터: ${JSON.stringify(input.metadata ?? {})}`,
    "",
    "출력 형식:",
    JSON.stringify(
      {
        title: "",
        hook: "",
        script: "",
        caption: "",
        hashtags: [],
        warnings: [],
      },
      null,
      2,
    ),
    "",
    result.prompt,
  ].join("\n");
}

export async function generateScript(input: GenerateScriptInput): Promise<{
  script: GeneratedScript;
  prompt: string;
  model: string;
}> {
  const prompt = buildScriptPrompt(input);

  // The first implementation is deterministic so CRUD and versioning can be built
  // before a paid LLM provider is configured.
  const script = createDraftScript(input);

  return {
    script,
    prompt,
    model: "mock-script-writer",
  };
}

function buildPromptParts(input: GenerateScriptInput): PromptBuildResult {
  switch (input.sourceType) {
    case "NEWS":
      return {
        prompt: "확인되지 않은 사실은 단정하지 말고, 현재 상황과 의미를 균형 있게 설명한다.",
        structure: ["Hook", "Context", "Why It Matters", "Current Status", "Closing"],
        rules: ["원문 기사를 그대로 베끼지 않는다.", "정치/사회 이슈는 중립적으로 작성한다.", "날짜와 출처 정보를 보존한다."],
      };
    case "BOOK":
      return {
        prompt: "책을 과도하게 요약하지 않고, 읽고 싶게 만드는 프리뷰 대본을 작성한다.",
        structure: ["Hook", "Book Info", "Preview", "Why Read", "Recommend", "Closing"],
        rules: ["본문 긴 문장 직접 인용 금지", "결말/반전 스포일러 금지", "출판사 소개문 그대로 복사 금지"],
      };
    case "MOVIE":
    case "DRAMA":
      return {
        prompt: "초반 설정과 분위기 중심으로 작품을 소개하고, 핵심 반전과 결말은 숨긴다.",
        structure: ["Hook", "Basic Info", "Mood Preview", "Why Watch", "Recommend", "Closing"],
        rules: ["결말 스포일러 금지", "범인/최종 빌런 공개 금지", "공식 줄거리 수준의 프리뷰 중심"],
      };
  }
}

function createDraftScript(input: GenerateScriptInput): GeneratedScript {
  const metadata = input.metadata ?? {};
  const category = typeof metadata.category === "string" ? metadata.category : sourceLabels[input.sourceType];
  const title = `${input.channelName} - ${input.sourceTitle}`;

  if (input.sourceType === "BOOK") {
    const author = typeof metadata.author === "string" ? metadata.author : "저자";
    const hook = `요즘 새로운 관점이 필요하다면, ${input.sourceTitle}을 한번 눈여겨보세요.`;

    return {
      title,
      hook,
      script: [
        hook,
        "",
        `오늘 소개할 책은 ${author}의 ${input.sourceTitle}입니다.`,
        `이 책은 ${category} 분야의 이야기를 바탕으로, 독자가 자기만의 질문을 떠올리게 만드는 프리뷰에 잘 어울립니다.`,
        "핵심 전개를 모두 설명하기보다, 책이 건네는 분위기와 생각할 거리에 집중해보면 좋습니다.",
        "차분히 읽을 책을 찾고 있거나, 짧은 시간 안에 다음 독서를 고르고 싶은 분께 추천합니다.",
        "",
        `${input.channelName}, ${input.sourceTitle}이었습니다.`,
      ].join("\n"),
      caption: `${input.sourceTitle} 프리뷰. 스포일러 없이 읽고 싶게 만드는 오늘의 추천입니다.`,
      hashtags: ["#도서추천", "#책프리뷰", "#북쇼츠"],
      warnings: ["mock_generation"],
    };
  }

  if (input.sourceType === "NEWS") {
    const hook = `${input.sourceTitle}, 지금 왜 주목받고 있을까요?`;

    return {
      title,
      hook,
      script: [
        hook,
        "",
        input.sourceDescription ?? "관련 소식의 핵심 내용을 짧게 정리합니다.",
        "이번 이슈는 현재 상황과 앞으로의 영향까지 함께 봐야 합니다.",
        "확인된 내용 중심으로 보면, 지금은 흐름을 차분히 살펴볼 시점입니다.",
        "",
        `${input.channelName}, 오늘의 이슈 한입이었습니다.`,
      ].join("\n"),
      caption: `${input.sourceTitle} 핵심 브리핑입니다.`,
      hashtags: ["#뉴스쇼츠", "#이슈정리", "#오늘뉴스"],
      warnings: ["mock_generation"],
    };
  }

  const hook = `${input.sourceTitle}, 스포일러 없이 먼저 분위기만 볼까요?`;

  return {
    title,
    hook,
    script: [
      hook,
      "",
      `${input.sourceTitle}은 ${category} 취향의 시청자에게 먼저 권하기 좋은 작품입니다.`,
      "구체적인 반전이나 결말은 말하지 않고, 초반 설정과 분위기만 짚어보겠습니다.",
      "몰입감 있는 전개와 작품의 톤이 궁금한 분이라면 후보 목록에 올려둘 만합니다.",
      "",
      `${input.channelName}, 오늘의 프리뷰였습니다.`,
    ].join("\n"),
    caption: `${input.sourceTitle} 스포일러 없는 프리뷰입니다.`,
    hashtags: input.sourceType === "MOVIE" ? ["#영화추천", "#영화프리뷰", "#무비스타그램"] : ["#드라마추천", "#시리즈추천", "#OTT추천"],
    warnings: ["mock_generation"],
  };
}
