/*
  Warnings:

  - Added the required column `userId` to the `Story` table without a default
    value. The pre-auth MVP had no User model and no ownership concept, so
    per an explicit product decision, existing single-user story data is
    discarded (not backfilled/attributed) as part of this migration.

*/
-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "anthropicApiKeyCiphertext" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- Discard pre-auth MVP data: no User model existed to attribute it to.
TRUNCATE TABLE "Feedback", "Entry", "Task", "PlotThread", "Character", "Story" CASCADE;

-- AlterTable
ALTER TABLE "Story" ADD COLUMN     "userId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Story" ADD CONSTRAINT "Story_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
