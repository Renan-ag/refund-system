import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api, fetcher } from "../../../helpers/api";
import type { ReceiptNewFormSchema } from "../schema";
import { toast } from "sonner";
import type { Receipt } from "../models/receipt";

export default function useReceipt(id?: string) {
  const { data, isLoading } = useQuery({
    queryKey: ["receipt", id],
    queryFn: () => fetcher(`receipts/${id}`),
    enabled: !!id,
  });

  const queryClient = useQueryClient();

  async function createReceipt(payload: ReceiptNewFormSchema) {
    try {
      const { data } = await api.post<{ receipt: Receipt }>(
        "/receipts",
        {
          receiptFile: payload.file[0],
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      queryClient.invalidateQueries({ queryKey: ["receipt"] });
      return data;
    } catch (error) {
      toast.error("Ocorreu um erro ao salvar o recibo.");
      throw error;
    }
  }

  async function deleteReceipt(receiptId: string) {
    try {
      await api.delete(`receipts/${receiptId}`);
      queryClient.invalidateQueries({ queryKey: ["receipt"] });
    } catch (error) {
      toast.error("Ocorreu um erro ao excluir o recibo.");
      throw error;
    }
  }

  async function generateReceiptDownloadLink(receiptId: string) {
    try {
      const { data } = await api.get<{ url: string }>(
        `receipts/download/${receiptId}`,
      );
      return data;
    } catch (error) {
      toast.error("Ocorreu um erro ao gerar o link de download do recibo.");
      throw error;
    }
  }

  return {
    receipt: data,
    receiptIsLoading: isLoading,
    createReceipt,
    deleteReceipt,
    generateReceiptDownloadLink,
  };
}
