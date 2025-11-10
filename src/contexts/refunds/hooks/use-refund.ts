import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api, fetcher } from "../../../helpers/api";
import type { Refund } from "../models/refund";
import type { RefundNewFormSchema } from "../schema";

export default function useRefund(id?: string) {
  const { data, isLoading } = useQuery<{ refund: Refund }>({
    queryKey: ["refund", id],
    queryFn: () => fetcher(`/refunds/${id}`),
    enabled: !!id,
  });

  const queryClient = useQueryClient();

  async function createRefund(payload: RefundNewFormSchema) {
    try {
      const { data } = await api.post<Refund>("/refunds", {
        title: payload.title,
        category: payload.category,
        value: payload.value,
        receipt: payload.receipt,
      });

      queryClient.invalidateQueries({ queryKey: ["refunds"] });
      return data;
    } catch (error) {
      toast.error(
        "Ocorreu um erro ao registrar os dados da solicitação de reembolso.",
      );
      throw error;
    }
  }

  async function deleteRefund(refundId: string) {
    try {
      await api.delete(`/refunds/${refundId}`);
      queryClient.invalidateQueries({ queryKey: ["refunds"] });
    } catch (error) {
      toast.error("Ocorreu um erro ao excluir a solicitação de reembolso.");
      throw error;
    }
  }

  return {
    refund: data?.refund,
    refundIsLoading: isLoading,
    createRefund,
    deleteRefund,
  };
}
