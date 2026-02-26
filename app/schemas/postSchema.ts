import z from "zod";

// Create Post Schema
export const createPostSchema = z.object({
  title: z
    .string()
    .min(1, "Title field is required")
    .max(255, "Title field must not be greater than 255"),
  description: z.string().min(1, "Description field is required"),
});
export type CreatePostForm = z.infer<typeof createPostSchema>;

// Update Post Schema
export const updatePostSchema = z.object({
  title: z
    .string()
    .min(1, "Title field is required")
    .max(255, "Title field must not be greater than 255"),
  description: z.string().min(1, "Description field is required"),
  status: z.boolean(),
});
export type UpdatePostForm = z.infer<typeof updatePostSchema>;

// Upload Post Schema
export const PostCsvImportSchema = z.object({
  file: z
    .any()
    .refine((files) => files?.length === 1, "CSV File is required")
    .refine(
      (files) => files?.[0]?.name.endsWith(".csv"),
      "Only CSV files are allowed",
    ),
});

export type PostCsvImportForm = z.infer<typeof PostCsvImportSchema>;
