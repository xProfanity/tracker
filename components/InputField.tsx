"use client"

interface Props {
	label: string
}

export default function InputField({label}: Props) {
	return (
		<div className="flex flex-col justify-center gap-2 w-3/5 mx-auto">
			<label>{label}</label>
			<input
				value=""
				className="border-2 border-black dark:border-white rounded-md p-2 w-full"
				onChange={()=>{}}
			/>
		</div>
	)
}
