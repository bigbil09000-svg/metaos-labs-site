-- Admin panel: member roles and suspension, idea review fields, site settings.
-- Only additions with defaults: existing members and ideas are kept as they are.
ALTER TABLE "users" ADD COLUMN "role" TEXT NOT NULL DEFAULT 'member';
ALTER TABLE "users" ADD COLUMN "suspended_at" TIMESTAMP(3);

ALTER TABLE "ideas" ADD COLUMN "status" TEXT NOT NULL DEFAULT 'new';
ALTER TABLE "ideas" ADD COLUMN "starred" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "ideas" ADD COLUMN "admin_reply" TEXT;
ALTER TABLE "ideas" ADD COLUMN "replied_at" TIMESTAMP(3);
CREATE INDEX "ideas_status_idx" ON "ideas"("status");

CREATE TABLE "site_settings" (
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "site_settings_pkey" PRIMARY KEY ("key")
);
