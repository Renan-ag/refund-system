import Text from "../../../components/text";
import Button from "../../../components/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "../../../components/dialog";
import type { ReactNode } from "react";

interface RefundDeleteConfirmationDialogProps {
  onConfirm: () => void;
  children: ReactNode;
}

export default function RefundDeleteConfirmationDialog({
  children,
  onConfirm,
}: RefundDeleteConfirmationDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>Excluir solicitação</DialogHeader>
        <DialogBody>
          <Text as="p" variant="paragraph-medium">
            Tem certeza que deseja excluir essa solicitação? Essa ação é
            irreversível.
          </Text>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancelar</Button>
          </DialogClose>
          <Button onClick={onConfirm}>Confirmar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
