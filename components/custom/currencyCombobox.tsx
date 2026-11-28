import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
  ComboboxValue,
} from "../ui/combobox";
import { Currency } from "@/lib/types";

type CurrencyComboboxProps = {
  currencies: Currency[];
  onValueChange: (value: string | null) => void;
  placeholder: string | null;
  width: string | null;
  height: string | null;
};

export default function CurrencyCombobox({
  currencies,
  onValueChange,
  placeholder,
  width,
  height,
}: CurrencyComboboxProps) {
  return (
    <Combobox items={currencies} onValueChange={onValueChange}>
      <ComboboxInput
        placeholder={placeholder || ""}
        className={`border-none bg-secondary! text-accent2 ${width} ${height}`}
      />

      <ComboboxContent className="bg-secondary text-accent2">
        <ComboboxEmpty>No Currency was found.</ComboboxEmpty>
        <ComboboxList>
          {currencies.map((item) => {
            return (
              <ComboboxItem key={item.id} value={item.id}>
                {item.id}
              </ComboboxItem>
            );
          })}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
