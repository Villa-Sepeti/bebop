import { sql } from "drizzle-orm";
import { db } from "./db";
import type { Config } from "./config";
import type { Logger } from "winston";

// Deletes events older than `retention.days` together with their params,
// claims and traces. Works in small batches and yields between them so the
// single-threaded server keeps answering /collect and /graphql meanwhile.
export const runRetention = async (
  config: Config,
  logger: Logger
): Promise<number> => {
  const days = config.retention?.days;
  if (!days) return 0;
  const batchSize = config.retention?.batchSize ?? 200;
  const cutoff = Math.floor(Date.now() / 1000) - days * 86400;

  let deleted = 0;
  while (true) {
    const rows = await db.all<{ id: string }>(
      sql`SELECT id FROM events WHERE created_at < ${cutoff} LIMIT ${batchSize}`
    );
    if (rows.length === 0) break;
    const ids = sql.join(
      rows.map((r) => sql`${r.id}`),
      sql`, `
    );
    await db.transaction(async (tx) => {
      await tx.run(sql`DELETE FROM events_params WHERE event_id IN (${ids})`);
      await tx.run(sql`DELETE FROM events_claims WHERE event_id IN (${ids})`);
      await tx.run(sql`DELETE FROM events_traces WHERE event_id IN (${ids})`);
      await tx.run(sql`DELETE FROM events WHERE id IN (${ids})`);
    });
    deleted += rows.length;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  if (deleted > 0) {
    logger.info(`Retention: deleted ${deleted} events older than ${days} days`);
  }
  return deleted;
};

export const scheduleRetention = (config: Config, logger: Logger) => {
  if (!config.retention?.days) return;
  const intervalMs = (config.retention.intervalHours ?? 6) * 3600 * 1000;
  let running = false;
  const tick = async () => {
    if (running) return;
    running = true;
    try {
      await runRetention(config, logger);
    } catch (error) {
      logger.error("Retention run failed", error);
    } finally {
      running = false;
    }
  };
  setTimeout(tick, 60 * 1000);
  setInterval(tick, intervalMs);
  logger.info(
    `Retention enabled: ${config.retention.days} days, every ${config.retention.intervalHours}h`
  );
};
