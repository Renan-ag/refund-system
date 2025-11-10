export const formatCurrencyBRL = (value: number) => {
  return new Intl.NumberFormat("pt-br", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const routes = {
  home: "/",
  components: "/dev/components",
  refundRequestDetails: "/solicitacao-reembolso/:id",
  newRefundRequest: "/solicitacao-reembolso/registrar",
  finishedRequest: "/solicitacao-reembolso/registro-finalizado",
};
