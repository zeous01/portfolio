import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const s3Client = new S3Client({
  forcePathStyle: true,
  region: process.env.SUPABASE_REGION,
  endpoint: process.env.SUPABASE_S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.SUPABASE_S3_ACCESS_KEY!,
    secretAccessKey: process.env.SUPABASE_S3_SECRET_KEY!,
  },
});

export async function uploadToS3(file: File, path: string) {
  const buffer = Buffer.from(await file.arrayBuffer());
  
  const command = new PutObjectCommand({
    Bucket: "saas_data",
    Key: path,
    Body: buffer,
    ContentType: file.type,
  });

  await s3Client.send(command);
  
  // Return the relative path to store in DB
  return path;
}