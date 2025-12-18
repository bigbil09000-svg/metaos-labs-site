-- AlterTable: Add updated_at column to users table
ALTER TABLE "users" ADD COLUMN "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable: Add version column to agents table  
ALTER TABLE "agents" ADD COLUMN "version" TEXT NOT NULL DEFAULT '1.0.0';

-- CreateIndex for agents id and version
CREATE UNIQUE INDEX "agents_id_version_key" ON "agents"("id", "version");
