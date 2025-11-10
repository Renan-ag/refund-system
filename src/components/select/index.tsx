import {
  Root as SelectRoot,
  Trigger as SelectTrigger,
  Value as SelectValue,
  Icon as SelectIcon,
  Portal,
  Content,
  Item,
  ItemIndicator,
  ItemText,
  Viewport,
} from "@radix-ui/react-select";
import ChevronDownIcon from "../../assets/icons/ChevronDown.svg?react";
import CheckIcon from "../../assets/icons/Check.svg?react";
import Text from "../text";
import {
  selectIconVariants,
  selectItemIndicatorVariants,
  selectItemTextVariants,
  selectItemVariants,
  selectOptionsWrapperVariants,
  selectTextVariants,
  selectVariants,
  type selectItemVariantsProps,
  type selectVariantsProps,
} from "./select.variants";
import type { ComponentProps } from "react";

type OPTION = { value: string; label: string | null };

interface SelectProps
  extends Omit<ComponentProps<typeof SelectRoot>, "size">,
    selectVariantsProps {
  options: Array<OPTION>;
  placeholder?: string;
  error?: string;
}

export default function Select({
  options,
  disabled,
  size,
  placeholder,
  error,
  ...props
}: SelectProps) {
  return (
    <div className="flex flex-col gap-2">
      <SelectRoot disabled={disabled} {...props}>
        <SelectTrigger className={selectVariants({ disabled, size })}>
          <Text variant="input-text" className={selectTextVariants()}>
            <SelectValue
              placeholder={placeholder ? placeholder : "Selecione..."}
            />
          </Text>

          <SelectIcon className={selectIconVariants({ size })} asChild>
            <ChevronDownIcon />
          </SelectIcon>
        </SelectTrigger>
        <Portal>
          <Content className={selectOptionsWrapperVariants()} position="popper">
            <Viewport className="p-2">
              {options.map((option) => (
                <SelectItem option={option} key={`option-${option.value}`} />
              ))}
              {options.length === 0 && (
                <div className="text-center">
                  <Text variant="label-medium" className="text-gray-200">
                    Não há opções para este select.
                  </Text>
                </div>
              )}
            </Viewport>
          </Content>
        </Portal>
      </SelectRoot>

      {error && (
        <Text variant="label-small" className="text-danger">
          {error}
        </Text>
      )}
    </div>
  );
}

interface SelectItemProps extends selectItemVariantsProps {
  option: OPTION;
}

function SelectItem({ option, size }: SelectItemProps) {
  return (
    <Item className={selectItemVariants({ size })} value={option.value}>
      <ItemText>
        <Text variant="input-text" className={selectItemTextVariants()}>
          {option.label ? option.label : option.value}
        </Text>
      </ItemText>
      <ItemIndicator className={selectItemIndicatorVariants({ size })}>
        <CheckIcon />
      </ItemIndicator>
    </Item>
  );
}
