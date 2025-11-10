import { useMemo } from "react";
import { useWatch } from "react-hook-form";
import Icon from "../icon";
import Text from "../text";
import {
  inputSingleFileIconVariants,
  inputSingleFileIconWrapperVariants,
  inputSingleFileVariants,
  type inputSingleFileVariantsProps,
} from "./input-single-file.variants";
import { inputTextWrapperVariants } from "../input-text/input-text.variants";
import cx from "classnames";

import CloudArrowUpIcon from "../../assets/icons/CloudArrowUp.svg?react";

interface InputSingleFileProps
  extends inputSingleFileVariantsProps,
    Omit<React.ComponentProps<"input">, "size"> {
  error?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
}

export default function InputSingleFile({
  size,
  error,
  form,
  ...props
}: InputSingleFileProps) {
  const formValues = useWatch({ control: form.control });
  const name = props.name || "";
  const formFile: File = useMemo(
    () => formValues[name]?.[0],
    [formValues, name],
  );

  return (
    <div>
      <>
        <div className="w-full relative group cursor-pointer">
          <input
            type="file"
            className="absolute top-0 right-0 w-full h-full opacity-0 cursor-pointer"
            {...props}
          />
          <div className={inputSingleFileVariants({ size })}>
            <div className={cx(inputTextWrapperVariants({ size }), "flex-1")}>
              <Text variant="input-text">
                {formFile
                  ? formFile.name
                  : "Arraste o arquivo ou clique para selecionar"}
              </Text>
            </div>
            <div className={inputSingleFileIconWrapperVariants({ size })}>
              <Icon
                svg={CloudArrowUpIcon}
                className={inputSingleFileIconVariants({ size })}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1 mt-1">
          {error && (
            <Text variant="label-small" className="text-danger">
              {error}
            </Text>
          )}
        </div>
      </>
    </div>
  );
}
