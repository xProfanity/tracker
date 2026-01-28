import Image from "next/image";
import InputField from "@/components/InputField"

export default function Home() {
	return (
		<main className="w-full h-screen relative">
				<div className="w-full h-full max-w-3xl border-x border-gray-800 mx-auto relative py-20">
				<header className="poppins-bold font-bold text-3xl text-center">Finance Tracker</header>

				<div className="mt-16 w-full flex flex-col gap-8 justify-center">
					
					<InputField label="Category" />
					<InputField label="Description" />
					<InputField label="Amount" />
				</div>
			</div>
		</main>
	);
}
