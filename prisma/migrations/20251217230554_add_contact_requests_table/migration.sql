-- CreateEnum
CREATE TYPE "Status" AS ENUM ('NEW', 'PENDING', 'ACCEPTED', 'REJECTED');

-- AlterTable
ALTER TABLE "sessions" ADD COLUMN     "impersonatedBy" TEXT;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "banExpires" TIMESTAMP(3),
ADD COLUMN     "banReason" TEXT,
ADD COLUMN     "banned" BOOLEAN DEFAULT false,
ADD COLUMN     "role" TEXT;

-- CreateTable
CREATE TABLE "contact_requests" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "message" VARCHAR(3000) NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'NEW',

    CONSTRAINT "contact_requests_pkey" PRIMARY KEY ("id")
);
