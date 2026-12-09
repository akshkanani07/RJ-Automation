CREATE TYPE "InquiryStatus" AS ENUM ('NEW', 'CONTACTED', 'CLOSED');

ALTER TABLE "ContactMessage"
ADD COLUMN "status" "InquiryStatus" NOT NULL DEFAULT 'NEW',
ADD COLUMN "notes" TEXT;

CREATE INDEX "ContactMessage_status_createdAt_idx"
ON "ContactMessage"("status", "createdAt");

CREATE TABLE "Testimonial" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "quote" TEXT NOT NULL,
  "approvedByClient" BOOLEAN NOT NULL DEFAULT false,
  "published" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Testimonial_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Testimonial_published_createdAt_idx"
ON "Testimonial"("published", "createdAt");

CREATE TABLE "InsightPost" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "excerpt" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "seoTitle" TEXT,
  "seoDescription" TEXT,
  "published" BOOLEAN NOT NULL DEFAULT false,
  "publishedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "InsightPost_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "InsightPost_slug_key" ON "InsightPost"("slug");
CREATE INDEX "InsightPost_published_publishedAt_idx"
ON "InsightPost"("published", "publishedAt");

CREATE TABLE "SiteSettings" (
  "id" TEXT NOT NULL DEFAULT 'public',
  "contactEmail" TEXT,
  "phone" TEXT,
  "location" TEXT,
  "workingHours" TEXT,
  "aboutCopy" TEXT,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
);
