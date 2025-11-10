import InputText from "../../../components/input-text";
import MagnifyingGlassIcon from "../../../assets/icons/MagnifyingGlass.svg?react";
import ButtonIcon from "../../../components/button-icon";
import useRefunds from "../hooks/use-refunds";
import { useState } from "react";

export default function RefundSearch() {
  const [inputValue, setInputValue] = useState("");
  const { filters } = useRefunds();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleClickSearch = () => {
    filters.setQ(inputValue);
  };

  return (
    <div className="flex gap-3">
      <InputText
        className="flex-1"
        onChange={handleInputChange}
        placeholder="Pesquisar pelo nome"
      />
      <ButtonIcon svg={MagnifyingGlassIcon} onClick={handleClickSearch} />
    </div>
  );
}
