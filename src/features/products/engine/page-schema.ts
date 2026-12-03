import * as z from 'zod';

// The page as data. A product page is a list of typed blocks placed in
// regions; the renderer knows nothing about socks or bikes.

// media: photos · aside: the card's fields · signoff: the perforated tear-off
// (price, quantity, buy) · main: the card's sections below.
export const REGIONS = ['media', 'aside', 'signoff', 'main'] as const;

export const blockSchema = z.object({
  // Stable id: rules target blocks by key, never by position.
  key: z.string().regex(/^[a-z0-9-]+$/, 'kebab-case key'),
  type: z.string().min(1),
  region: z.enum(REGIONS).default('main'),
  // Ties on order are broken by key, so rendering is deterministic.
  order: z.number().default(100),
  settings: z.record(z.unknown()).default({}),
  // Kept in zen mode.
  essential: z.boolean().default(false),
  // Cannot be removed by rules, the Studio or the AI (safety, legal, price).
  protected: z.boolean().default(false),
  // Section menu entry for long pages.
  navLabel: z.string().optional(),
  // Blocks sharing a section (heading + content) move together.
  section: z.string().optional(),
});

export const pageSchema = z
  .object({
    template: z.enum(['split', 'dossier']),
    tone: z.enum(['playful', 'expert', 'friendly']),
    blocks: z.array(blockSchema),
  })
  .superRefine((page, ctx) => {
    const seen = new Set<string>();
    page.blocks.forEach((b, i) => {
      if (seen.has(b.key)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['blocks', i, 'key'],
          message: `Duplicate block key "${b.key}"`,
        });
      }
      seen.add(b.key);
    });
  });

export type Block = z.infer<typeof blockSchema>;
export type BlockInput = z.input<typeof blockSchema>;
export type PageSchema = z.infer<typeof pageSchema>;
export type Region = (typeof REGIONS)[number];

export const sortBlocks = (blocks: Block[]) =>
  [...blocks].sort((a, b) => a.order - b.order || a.key.localeCompare(b.key));

export const blocksIn = (page: PageSchema, region: Region, zen = false) =>
  sortBlocks(
    page.blocks.filter(
      (b) => b.region === region && (!zen || b.essential || b.protected),
    ),
  );
