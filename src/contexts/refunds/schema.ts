import { z } from "zod";
import { CATEGORY } from "./models/refund";

const categoryKeys = Object.keys(CATEGORY) as [
  keyof typeof CATEGORY,
  ...(keyof typeof CATEGORY)[],
];

export const refundNewFormSchema = z.object({
  title: z.string().min(1, { message: "Campo obrigatório" }),
  category: z.enum(categoryKeys, { message: "Campo obrigatório" }),
  value: z
    .number({ message: "Campo obrigatório" })
    .min(0, { message: "Valor inválido" }),
  receipt: z.uuid({ message: "UUID inválido" }).optional(),
});

export type RefundNewFormSchema = z.infer<typeof refundNewFormSchema>;
