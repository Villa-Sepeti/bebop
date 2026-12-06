import { create as createConfig } from "@gokceno/konfeti";
import type { CamelCaseConfig } from "@gokceno/konfeti/types";
import * as z from "zod";

const configSchema = z.object({
  auth: z.object({
    bearer_tokens: z.array(z.string()),
    jwt: z.object({
      secret: z.string(),
      opts: z.object({
        max_age: z.string(),
      }),
      claims: z.array(z.string()),
    }),
    cors: z.object({
      allowed_origins: z.array(z.string().url()),
    }),
  }),
  event_types: z.array(
    z.object({
      type: z.string(),
      label: z.string().optional(),
      trace: z.boolean(),
      params: z.array(
        z.record(
          z.string(),
          z.object({
            type: z.union([z.literal("number"), z.literal("string")]),
            label: z.string(),
          })
        )
      ),
    })
  ),
  // Optional: existing bebop.yml files keep working unchanged.
  limits: z
    .object({
      max_limit: z.number().int().positive().default(100),
    })
    .default({ max_limit: 100 }),
  // Optional: retention cleanup is disabled unless `days` is set.
  retention: z
    .object({
      days: z.number().int().positive().optional(),
      interval_hours: z.number().positive().default(6),
      batch_size: z.number().int().positive().default(200),
    })
    .default({ interval_hours: 6, batch_size: 200 }),
});

export type RawConfig = z.infer<typeof configSchema>;
export type Config = CamelCaseConfig<RawConfig>;

export const { parse } = createConfig(configSchema);
