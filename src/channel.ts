import { aiToolShortForDay, aiToolShortVoiceLines } from "@winplaybox/style-kinetic-explainer";
import { aiToolSkipReason, toolForPost } from "../content/ai-free-hindi/tools";
import { SLOTS, START_DATE } from "./schedule";

export const CHANNEL = {
  id: "ai-free-hindi",
  name: "AI Free Hindi",
  composition: "AiToolShort",
  startDate: START_DATE,
  slots: SLOTS,
  narrated: true,
  autoPublish: false,
  youtubeHandle: "@AIFreeHindi",
  youtubeTokenSecret: "YT_TOKEN_AI_FREE_HINDI",
  metaSecretPrefix: "META_AI_FREE_HINDI",
  pinterestSecretPrefix: "PINTEREST_AI_FREE_HINDI",
} as const;

export interface PostMeta { title: string; description: string; tags: string[]; caption: string; language: string; categoryId: string; madeForKids?: boolean }

export const resolve = aiToolShortForDay;
export const voice = (n: number) => aiToolShortVoiceLines(resolve(n));
export const skip = aiToolSkipReason;

export function meta(n: number): PostMeta {
  const t = toolForPost(n)!;
  const src = `Source: ${t.source.url} (checked ${t.source.checked})`;
  return {
    title: `${t.name}: ${t.hook.roman} | Free AI Tool #${n} #shorts`.slice(0, 100),
    description: `${t.hook.roman}\n\nFREE MEIN KITNA: ${t.free.roman}\n${t.caution ? `DHYAN RAKHO: ${t.caution.roman}\n` : ""}\n${src}\nFree plan ki limits badalti rehti hain — official page par check karo.\n\nAgla kaunsa free AI tool chahiye? Comment karo 👇\nSubscribe @AIFreeHindi\n#freeai #aitools #hindi #shorts`,
    tags: [...t.tags, "free AI tools", "AI tools in Hindi", "AI Free Hindi", "shorts"],
    caption: `#${n} ${t.name} — ${t.free.roman}\nAgla tool kaunsa chahiye? Comment karo 👇\n#freeai #aitools #hindi #reels`,
    language: "hi",
    categoryId: "28"
  };
}
