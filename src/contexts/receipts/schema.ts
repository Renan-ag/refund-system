import { z } from "zod";

const MAX_FILE_SIZE_IN_MB = 2;
const MAX_FILE_SIZE_IN_BYTES = MAX_FILE_SIZE_IN_MB * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "jpg", "png"];

export const receiptNewFormSchema = z.object({
  file: z
    .instanceof(FileList)
    .refine((files) => files?.length === 1, "Campo obrigatório")
    .refine(
      (files) => files[0].size <= MAX_FILE_SIZE_IN_BYTES,
      `O arquivo não pode ser maior que ${MAX_FILE_SIZE_IN_MB}MB`,
    )
    .refine(
      (files) => {
        const fileExtension = files[0].name.split(".").pop()?.toLowerCase();
        return fileExtension
          ? ALLOWED_EXTENSIONS.includes(fileExtension)
          : false;
      },
      `Tipo de arquivo inválido. Apenas ${ALLOWED_EXTENSIONS.join(", ")} são permitidos`,
    ),
});

export type ReceiptNewFormSchema = z.infer<typeof receiptNewFormSchema>;
