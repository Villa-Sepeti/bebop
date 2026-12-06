CREATE INDEX IF NOT EXISTS `events_created_at_idx` ON `events` (`created_at`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `events_event_name_created_at_idx` ON `events` (`event_name`,`created_at`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `events_claims_event_id_idx` ON `events_claims` (`event_id`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `events_claims_name_value_idx` ON `events_claims` (`claim_name`,`claim_value`,`event_id`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `events_params_event_id_idx` ON `events_params` (`event_id`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `events_params_name_value_idx` ON `events_params` (`param_name`,`param_value`,`event_id`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `events_traces_event_id_idx` ON `events_traces` (`event_id`);