import Container from "../container";
import Brand from "../../assets/images/Brand.svg?react";
import NavLink from "../nav-link";
import Button from "../button";
import { useNavigate } from "react-router-dom";
import { routes } from "../../helpers/utils";

export default function MainNavbar() {
  const navigate = useNavigate();

  const handleClickNewRequest = () => {
    navigate(routes.newRefundRequest);
  };

  return (
    <Container
      as="nav"
      className="flex flex-col gap-4 md:flex-row items-center justify-between mt-4"
    >
      <Brand className="h-8" />

      <ul className="flex items-center gap-4 flex-col md:flex-row">
        <li>
          <NavLink to={routes.home}>Solicitações de reembolso</NavLink>
        </li>
        <li>
          <Button onClick={handleClickNewRequest}>Nova solicitação</Button>
        </li>
      </ul>
    </Container>
  );
}
