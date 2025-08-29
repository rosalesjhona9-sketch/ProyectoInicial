/*
  Warnings:

  - Added the required column `contraseña` to the `usuario` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."usuario" ADD COLUMN     "contraseña" TEXT NOT NULL;
