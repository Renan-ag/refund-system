import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import InputText from "../components/input-text";
import Select from "../components/select";
import NavLink from "../components/nav-link";
import Container from "../components/container";
import Card from "../components/card";
import Text from "../components/text";
import BadgeIcon from "../components/badge-icon";

import SearchIcon from "../assets/icons/MagnifyingGlass.svg?react";
import BedIcon from "../assets/icons/Bed.svg?react";
import ForkKnifeIcon from "../assets/icons/ForkKnife.svg?react";
import PoliceCarIcon from "../assets/icons/PoliceCar.svg?react";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "../components/dialog";
import InputSingleFile from "../components/input-single-file";
import { useForm } from "react-hook-form";

export default function PageComponents() {
  const form = useForm();
  return (
    <Container className="flex flex-col gap-5 py-8 px-4">
      <Card className="flex gap-3 items-center">
        <Text variant="heading-small">Componente NavLink</Text>
        <NavLink to="/2">Link 1</NavLink>
        <NavLink to="/1">Link 2</NavLink>
        <NavLink to="/dev/components">Link Ativo</NavLink>
      </Card>

      <Card className="flex items-center gap-3">
        <Text variant="heading-small">Componente Button</Text>
        <Button>Nova solicitação</Button>
        <Button disabled>Editar solicitação</Button>
      </Card>

      <Card className="flex gap-3 items-center">
        <Text variant="heading-small">Componente ButtonIcon</Text>
        <ButtonIcon svg={SearchIcon} />
        <ButtonIcon svg={SearchIcon} handling={true} />
      </Card>

      <Card className="grid grid-cols-2 gap-3">
        <Text variant="heading-small" className="col-span-2">
          Componente InputText
        </Text>
        <InputText
          name="teste"
          id="teste-input-text"
          placeholder="Placeholder"
        />
        <InputText
          name="teste-disabled"
          placeholder="Input desabilitado"
          disabled
        />
      </Card>

      <Card className="flex flex-col gap-2">
        <Text variant="heading-small">Componente Select</Text>
        <div className="max-w-40 w-full">
          <Select
            options={[
              { label: "Opção 1", value: "1" },
              { label: "Opção 2", value: "2" },
              { label: "Opção 3", value: "3" },
            ]}
          />
        </div>
      </Card>

      <Card>
        <Text variant="heading-medium">Componente Card</Text>
      </Card>

      <Card className="flex gap-3 items-center">
        <Text variant="heading-small">Componente BadgeIcon</Text>
        <BadgeIcon svg={BedIcon} />
        <BadgeIcon svg={ForkKnifeIcon} />
        <BadgeIcon svg={PoliceCarIcon} />
      </Card>

      <Card className="flex gap-3 items-center">
        <Text variant="heading-small">Componente Dialog</Text>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Abrir Modal</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Teste dialog</DialogHeader>
            <DialogBody>
              <Text as="div">Teste conteúdo do dialog</Text>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancelar</Button>
              </DialogClose>
              <Button>Adicionar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Card>

      <Card className="flex gap-3 items-center">
        <Text variant="heading-small">Componente InputSingleFile</Text>
        <div>
          <InputSingleFile
            id="teste-input-single-file"
            form={form}
            {...form.register("teste")}
          />
        </div>
      </Card>
    </Container>
  );
}
