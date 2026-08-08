import z from "zod";

export const createFileSchema = z.object({
  filename: z.string("Filename is required"),
  content: z.string().optional(),
  path: z.string("Path is required"),
});

export const createDirSchema = z.object({
  dirname: z.string("Directory name is required"),
  path: z.string("Path is required"),
});

export const deleteSchema = z.object({
  paths: z.array(z.string(), "Paths are required"),
});

export const renameSchema = z.object({
  paths: z.array(
    z.object({
      path: z.string("Path is required"),
      newPath: z.string("New path is required"),
    }),
  ),
});

export const editFileSchema = z.object({
  path: z.string("Path is required"),
  newContent: z.string("New content is required"),
});

export const uploadFileSchema = z.object({
  path: z.string("Path is required"),
});

export const wgetSchema = z.object({
  url: z.string("URL is required").url("Invalid URL"),
  path: z.string("Path is required"),
  filename: z.string("Filename is required"),
});

export type createFileDTo = z.infer<typeof createFileSchema>;
export type createDirDTo = z.infer<typeof createDirSchema>;
export type deleteDTo = z.infer<typeof deleteSchema>;
export type renameDTo = z.infer<typeof renameSchema>;
export type editFileDTo = z.infer<typeof editFileSchema>;
export type uploadFileDTo = z.infer<typeof uploadFileSchema>;
export type wgetDTo = z.infer<typeof wgetSchema>;
