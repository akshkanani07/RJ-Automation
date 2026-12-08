/*
  Warnings:

  - You are about to drop the column `emailStatus` on the `ContactMessage` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ContactMessage" DROP COLUMN "emailStatus",
ALTER COLUMN "email" DROP NOT NULL;
