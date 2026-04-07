import { S3Client } from "@aws-sdk/client-s3";

export const s3 = new S3Client({
  forcePathStyle: true, // Supabase ke liye ye lazmi hai
  region: "ap-southeast-1", // Apna region check kar lein
  endpoint: "https://bfdvukhmvxsiqegmklxv.storage.supabase.co/storage/v1/s3",
  credentials: {
    accessKeyId: process.env.SUPABASE_S3_ACCESS_KEY!,
    secretAccessKey: process.env.SUPABASE_S3_SECRET_KEY!,
  },
});