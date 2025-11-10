import Button from "../components/button";
import Text from "../components/text";
import Card from "../components/card";
import Container from "../components/container";
import InputText from "../components/input-text";
import { CATEGORY_LABEL_VALUE } from "../contexts/refunds/models/refund";
import Select from "../components/select";
import InputSingleFile from "../components/input-single-file";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  refundReceiptSchema,
  type RefundReceiptFormData,
} from "../contexts/refundReceipts/schema";
import useRefundReceipt from "../contexts/refundReceipts/hooks/use-refund-receipt";
import { useTransition } from "react";
import { useNavigate } from "react-router-dom";
import { routes } from "../helpers/utils";

export default function PageNewRefundRequest() {
  const navigate = useNavigate();
  const { createReceiptWithRefund } = useRefundReceipt();
  const form = useForm<RefundReceiptFormData>({
    resolver: zodResolver(refundReceiptSchema),
  });
  const [isCreating, startTransition] = useTransition();

  function handleSubmit(data: RefundReceiptFormData) {
    startTransition(async () => {
      await createReceiptWithRefund(
        { category: data.category, title: data.title, value: data.value },
        { file: data.file },
      );

      navigate(routes.finishedRequest);
    });
  }

  return (
    <Container className="max-w-lg">
      <Card className="p-10 flex flex-col gap-10">
        <header>
          <Text as="h2" className="mb-3" variant="heading-medium">
            Nova solicitação de reembolso
          </Text>
          <Text as="p" variant="paragraph-medium">
            Dados da despesa para solicitar reembolso.
          </Text>
        </header>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <Text as="label" className="uppercase" variant="label-extra-small">
              Nome da solicitação
            </Text>
            <InputText
              error={form.formState.errors.title?.message}
              {...form.register("title")}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Text
                as="label"
                className="uppercase"
                variant="label-extra-small"
              >
                Categoria
              </Text>
              <Controller
                name="category"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Select
                    {...field}
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    options={CATEGORY_LABEL_VALUE}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Text
                as="label"
                className="uppercase"
                variant="label-extra-small"
              >
                Valor
              </Text>
              <InputText
                {...form.register("value", { valueAsNumber: true })}
                error={form.formState.errors.value?.message}
                step={0.01}
                type="number"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Text as="label" className="uppercase" variant="label-extra-small">
              Comprovante
            </Text>
            <InputSingleFile
              form={form}
              error={form.formState.errors.file?.message}
              {...form.register("file")}
            />
          </div>
          <div className="flex flex-col gap-4">
            <Button handling={isCreating} type="submit">
              {isCreating ? "Enviando..." : "Enviar"}
            </Button>
          </div>
        </form>
      </Card>
    </Container>
  );
}
