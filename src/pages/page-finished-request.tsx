import Card from "../components/card";
import Container from "../components/container";
import Text from "../components/text";

import SuccessCheckImage from "../assets/images/SuccessCheck.svg?react";
import Button from "../components/button";
import { useNavigate } from "react-router-dom";
import { routes } from "../helpers/utils";

export default function PageFinishedRequest() {
  const navigate = useNavigate();

  const handleClickNewRequest = () => {
    navigate(routes.newRefundRequest);
  };

  return (
    <Container className="max-w-lg">
      <Card className="p-10 flex flex-col items-center gap-6">
        <Text
          as="h2"
          variant="heading-large"
          className="text-primary text-center"
        >
          Solicitação enviada!
        </Text>
        <SuccessCheckImage className="w-24 h-24 fill-transparent" />
        <Text as="p" variant="paragraph-medium" className="text-center">
          Agora é apenas aguardar! Sua solicitação será analisada e, em breve, o
          setor financeiro irá entrar em contato com você.
        </Text>

        <Button onClick={handleClickNewRequest} className="mt-4">
          Nova solicitação
        </Button>
      </Card>
    </Container>
  );
}
