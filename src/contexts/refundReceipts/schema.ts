import { z } from "zod";
import { refundNewFormSchema } from "../refunds/schema";
import { receiptNewFormSchema } from "../receipts/schema";

export const refundReceiptSchema = refundNewFormSchema
  .omit({ receipt: true })
  .merge(receiptNewFormSchema);

export type RefundReceiptFormData = z.infer<typeof refundReceiptSchema>;
