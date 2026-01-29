"use client"

import {
	Combobox,
	ComboboxInput,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxList,
	ComboboxItem
} from "@/components/ui/combobox"

interface Props {
	items?: string[] | undefined
	placeholder: string
}

export default function ComboboxBuild({items, placeholder}: Props) {
	return (
		<Combobox items={items}>
      <ComboboxInput placeholder={placeholder} />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
	)
}
