import s3Client from "@app/lib/s3-service"; // Aapka prisma client instance
import { uploadToS3 } from "./s3-service";
  
// 1. Project Image Upload Helper
export async function updateProjectImage(projectId: number, userId: number, file: File) {
  const fileExt = file.name.split('.').pop();
  const path = `${userId}/${projectId}/project-pic-${Date.now()}.${fileExt}`;

  const uploadedPath = await uploadToS3(file, path);

  return await s3Client.project.update({
    where: { id: projectId, userId: userId }, // Security check: userId lazmi check karein
    data: { imageUrl: uploadedPath },
  });
}

// 2. Skill Icon Upload Helper
export async function updateSkillIcon(skillId: number, userId: number, file: File) {
  const fileExt = file.name.split('.').pop();
  const path = `${userId}/skills/icon-${skillId}-${Date.now()}.${fileExt}`;

  const uploadedPath = await uploadToS3(file, path);

  return await s3Client.skill.update({
    where: { id: skillId, userId: userId },
    data: { iconImageLink: uploadedPath },
  });
}

// 3. User Profile Image Helper (About Model)
export async function updateProfileImage(userId: number, file: File) {
  const fileExt = file.name.split('.').pop();
  const path = `${userId}/profile/avatar-${Date.now()}.${fileExt}`;

  const uploadedPath = await uploadToS3(file, path);

  return await s3Client.about.update({
    where: { userId: userId },
    data: { profileImageUrl: uploadedPath },
  });
}