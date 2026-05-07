import { z } from "zod";

export const sourceTypes = ["NEWS", "BOOK", "MOVIE", "DRAMA"] as const;
export const contentStatuses = [
  "DRAFT",
  "SCRIPT_GENERATED",
  "SCRIPT_APPROVED",
  "TTS_GENERATED",
  "VIDEO_RENDERED",
  "UPLOAD_READY",
  "UPLOADED",
  "FAILED",
] as const;

export const sourceTypeSchema = z.enum(sourceTypes);
export type SourceType = z.infer<typeof sourceTypeSchema>;

export const contentStatusSchema = z.enum(contentStatuses);
export type ContentStatus = z.infer<typeof contentStatusSchema>;

export const channelProfileInputSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional().nullable(),
  contentTypes: z.array(sourceTypeSchema).min(1),
  defaultCategories: z.array(z.string()).default([]),
  tone: z.string().min(1),
  scriptStyle: z.string().min(1),
  targetDurationSec: z.coerce.number().int().min(15).max(180).default(45),
  videoTemplateKey: z.string().optional().nullable(),
  isActive: z.boolean().optional(),
});

export const sourceItemInputSchema = z.object({
  sourceType: sourceTypeSchema,
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  sourceUrl: z.string().url().optional().nullable(),
  thumbnailUrl: z.string().url().optional().nullable(),
  publishedAt: z.string().datetime().optional().nullable(),
  metadata: z.record(z.string(), z.unknown()).optional().nullable(),
});

export const contentItemInputSchema = z.object({
  channelProfileId: z.string().min(1),
  sourceItemId: z.string().min(1),
  title: z.string().min(1),
  durationSec: z.coerce.number().int().min(15).max(180).optional().nullable(),
});

export const generateScriptRequestSchema = z.object({
  model: z.string().default("mock-script-writer"),
  regenerate: z.boolean().default(false),
});

export type ChannelProfileInput = z.infer<typeof channelProfileInputSchema>;
export type SourceItemInput = z.infer<typeof sourceItemInputSchema>;
export type ContentItemInput = z.infer<typeof contentItemInputSchema>;

export type GenerateScriptInput = {
  sourceType: SourceType;
  sourceTitle: string;
  sourceDescription?: string | null;
  metadata?: Record<string, unknown> | null;
  channelName: string;
  tone: string;
  scriptStyle: string;
  targetDurationSec: number;
};

export type GeneratedScript = {
  title: string;
  hook: string;
  script: string;
  caption: string;
  hashtags: string[];
  warnings: string[];
};
