import Button from "../components/button";
import Card from "../components/card";
import Container from "../components/container";
import InputText from "../components/input-text";
import Text from "../components/text";
import { CATEGORY_LABEL_VALUE } from "../contexts/refunds/models/refund";

import FileIcon from "../assets/icons/File.svg?react";
import Icon from "../components/icon";
import RefundDeleteConfirmationDialog from "../contexts/refunds/components/refund-delete-confirmation-dialog";
import useRefund from "../contexts/refunds/hooks/use-refund";
import { useNavigate, useParams } from "react-router-dom";
import Skeleton from "../components/skeleton";
import { formatCurrencyBRL, routes } from "../helpers/utils";
import useReceipt from "../contexts/receipts/hooks/use-receipt";

export default function PageRefundRequestDetails() {
  const { id } = useParams();
  const { refund, refundIsLoading, deleteRefund } = useRefund(id);
  const { generateReceiptDownloadLink } = useReceipt();
  const navigate = useNavigate();

  const categoryLabel = CATEGORY_LABEL_VALUE.find(
    (category) => category.value === refund?.category,
  )?.label;

  const handleClickOpenReceipt = async () => {
    if (!refund?.receipt) return;
    const { url } = await generateReceiptDownloadLink(refund.receipt.id);
    window.open(`${import.meta.env.VITE_API_URL}${url}`, "_blank");
  };

  const handleClickDelete = async () => {
    if (!refund || !id) return;
    await deleteRefund(refund.id);

    navigate(routes.home);
  };

  return (
    <Container className="max-w-lg">
      <Card className="p-10 flex flex-col gap-10">
        <header>
          <Text as="h2" className="mb-3" variant="heading-medium">
            Solicitação de reembolso
          </Text>
          <Text as="p" variant="paragraph-medium">
            Dados da despesa para solicitar reembolso.
          </Text>
        </header>
        <main className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            {refundIsLoading ? (
              <>
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-12 w-full" />
              </>
            ) : (
              <>
                <Text
                  as="label"
                  className="uppercase"
                  variant="label-extra-small"
                >
                  Nome da solicitação
                </Text>
                <InputText defaultValue={refund?.title} readOnly />
              </>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              {refundIsLoading ? (
                <>
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-12 w-full" />
                </>
              ) : (
                <>
                  <Text
                    as="label"
                    className="uppercase"
                    variant="label-extra-small"
                  >
                    Categoria
                  </Text>
                  <InputText
                    name="category"
                    defaultValue={categoryLabel}
                    readOnly
                  />
                </>
              )}
            </div>
            <div className="flex flex-col gap-2">
              {refundIsLoading ? (
                <>
                  <Skeleton className="h-4 w-18" />
                  <Skeleton className="h-12 w-full" />
                </>
              ) : (
                <>
                  <Text
                    as="label"
                    className="uppercase"
                    variant="label-extra-small"
                  >
                    Valor
                  </Text>
                  <InputText
                    readOnly
                    defaultValue={formatCurrencyBRL(Number(refund?.value))}
                  />
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Button
              disabled={refundIsLoading}
              variant="ghost"
              onClick={handleClickOpenReceipt}
            >
              <div className="flex justify-center items-center gap-2">
                <Icon svg={FileIcon} className="w-4 h-4 fill-transparent" />
                Abrir Comprovante
              </div>
            </Button>
            <RefundDeleteConfirmationDialog onConfirm={handleClickDelete}>
              <Button disabled={refundIsLoading}>Excluir</Button>
            </RefundDeleteConfirmationDialog>
          </div>
        </main>
      </Card>
    </Container>
  );
}
