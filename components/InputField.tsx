"use client"

import Combobox from "@/components/Combobox"
import {Input} from "@/components/ui/input"
import {Field, FieldLabel} from "@/components/ui/field"
import {Textarea} from "@/components/ui/textarea"

interface Props {
	label: string
	combobox?: true | boolean
	input_id?: string
	type?: string
	placeholder?: string
	items?: string[]
	textarea?: true | boolean
}

export default function InputField({label, combobox, textarea, input_id, type, placeholder, items}: Props) {
	return (
		<Field className="flex flex-col justify-center gap-2 w-3/5 mx-auto">
			<FieldLabel>{label}</FieldLabel>
			{combobox ? (
				<Combobox placeholder={placeholder} items={items} />
			) : textarea ? (
				<Textarea placeholder={placeholder} />
			) : (
						<Input id={input_id} type={type} placeholder={placeholder} />
				)}
		</Field>
	)
}
