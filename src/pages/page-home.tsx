import Card from "../components/card";
import Container from "../components/container";

import Text from "../components/text";

import Divider from "../components/divider";
import RefundsList from "../contexts/refunds/components/refunds-list";
import useRefunds from "../contexts/refunds/hooks/use-refunds";
import RefundSearch from "../contexts/refunds/components/refund-search";

export default function PageHome() {
  const { refunds: refundsResponse, isLoadingRefunds } = useRefunds();

  return (
    <Container className="max-w-270.5">
      <Card>
        <header className="space-y-5">
          <Text as="h2" variant="heading-medium">
            Solicitações
          </Text>

          <RefundSearch />
        </header>
        <Divider className="my-6" orientation="horizontal" />
        <RefundsList
          loading={isLoadingRefunds}
          totalPages={refundsResponse?.refunds.meta.lastPage || 0}
          currentPage={refundsResponse?.refunds.meta.currentPage || 1}
          refunds={refundsResponse?.refunds.data || []}
        />
      </Card>
    </Container>
  );
}
