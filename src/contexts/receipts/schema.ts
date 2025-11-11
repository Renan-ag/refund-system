import { z } from "zod";

const MAX_FILE_SIZE_MB = 2;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "jpg", "png"];

export const receiptNewFormSchema = z.object({
  file: z.instanceof(FileList).superRefine((files, ctx) => {
    if (!files || files.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Campo obrigatório",
      });
      return;
    }

    const file = files[0];

    if (file.size > MAX_FILE_SIZE_BYTES) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `O arquivo não pode ser maior que ${MAX_FILE_SIZE_MB}MB`,
      });
    }

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Tipo de arquivo inválido. Apenas ${ALLOWED_EXTENSIONS.join(", ")} são permitidos.`,
      });
    }
  }),
});

export type ReceiptNewFormSchema = z.infer<typeof receiptNewFormSchema>;
