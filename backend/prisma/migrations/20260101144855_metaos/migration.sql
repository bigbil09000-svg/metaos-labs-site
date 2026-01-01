/*
  Warnings:

  - You are about to drop the column `args` on the `approvals` table. All the data in the column will be lost.
  - You are about to drop the column `capability` on the `approvals` table. All the data in the column will be lost.
  - You are about to drop the column `preview` on the `approvals` table. All the data in the column will be lost.
  - You are about to drop the column `tool` on the `approvals` table. All the data in the column will be lost.
  - You are about to drop the column `details` on the `audit_logs` table. All the data in the column will be lost.
  - Added the required column `action` to the `approvals` table without a default value. This is not possible if the table is not empty.
  - Added the required column `details` to the `approvals` table without a default value. This is not possible if the table is not empty.
  - Added the required column `outcome` to the `audit_logs` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "approvals_user_id_idx";

-- AlterTable
ALTER TABLE "agents" ALTER COLUMN "version" DROP DEFAULT;

-- AlterTable
ALTER TABLE "approvals" DROP COLUMN "args",
DROP COLUMN "capability",
DROP COLUMN "preview",
DROP COLUMN "tool",
ADD COLUMN     "action" TEXT NOT NULL,
ADD COLUMN     "details" JSONB NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'pending';

-- AlterTable
ALTER TABLE "audit_logs" DROP COLUMN "details",
ADD COLUMN     "metadata" JSONB NOT NULL DEFAULT '{}',
ADD COLUMN     "outcome" TEXT NOT NULL,
ADD COLUMN     "tool" TEXT,
ALTER COLUMN "agent_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "capability_grants" ADD COLUMN     "granted" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "updated_at" DROP DEFAULT;

-- CreateTable
CREATE TABLE "chat_messages" (
    "id" TEXT NOT NULL,
    "session_id" TEXT NOT NULL,
    "user_id" TEXT,
    "message" TEXT NOT NULL,
    "response" TEXT NOT NULL,
    "message_type" TEXT NOT NULL DEFAULT 'text',
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "chat_messages_session_id_idx" ON "chat_messages"("session_id");

-- CreateIndex
CREATE INDEX "chat_messages_user_id_idx" ON "chat_messages"("user_id");

-- CreateIndex
CREATE INDEX "chat_messages_timestamp_idx" ON "chat_messages"("timestamp");

-- CreateIndex
CREATE INDEX "agent_installs_user_id_idx" ON "agent_installs"("user_id");

-- CreateIndex
CREATE INDEX "agent_installs_agent_id_idx" ON "agent_installs"("agent_id");

-- CreateIndex
CREATE INDEX "approvals_user_id_status_idx" ON "approvals"("user_id", "status");

-- CreateIndex
CREATE INDEX "audit_logs_agent_id_idx" ON "audit_logs"("agent_id");

-- CreateIndex
CREATE INDEX "capability_grants_user_id_agent_id_idx" ON "capability_grants"("user_id", "agent_id");
