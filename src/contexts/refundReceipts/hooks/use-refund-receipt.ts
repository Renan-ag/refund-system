import useReceipt from "../../receipts/hooks/use-receipt";
import type { ReceiptNewFormSchema } from "../../receipts/schema";
import useRefund from "../../refunds/hooks/use-refund";
import type { RefundNewFormSchema } from "../../refunds/schema";

export default function useRefundReceipt() {
  const { createRefund } = useRefund();
  const { createReceipt } = useReceipt();

  async function createReceiptWithRefund(
    refundData: RefundNewFormSchema,
    file: ReceiptNewFormSchema,
  ) {
    const responseReceipt = await createReceipt(file);
    const responseRefund = await createRefund({
      ...refundData,
      receipt: responseReceipt.receipt.id,
    });

    return { responseReceipt, responseRefund };
  }

  return {
    createReceiptWithRefund,
  };
}
