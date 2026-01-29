import Image from "next/image";
import InputField from "@/components/InputField"
import {Button} from "@/components/ui/button"

export default function Home() {
	return (
		<main className="w-full h-screen relative">
				<div className="w-full h-full max-w-3xl border-x border-gray-800 mx-auto relative py-20">
				<header className="poppins-bold font-bold text-3xl text-center">Finance Tracker</header>

				<div className="mt-16 w-full flex flex-col gap-8 justify-center">
					<InputField label="Category" placeholder="Choose a category" combobox items={["Food", "Transport", "Subscription", "Entertainment", "Other"]} />
					<InputField label="Description" textarea placeholder="Describe the purchase here..." />
					<InputField label="Amount" placeholder="Add the purchase amount" />
					<InputField label="Payment Method" combobox items={["Cash", "FDH 525", "FDH Card", "NB 626", "NB Card", "TNM Mpamba", "Airtel Money"]} placeholder="Pick the mode of the purchase" />
					<InputField label="Fee" placeholder="Add a fee for the purchase" />

					<div className="mt-16 w-full flex flex-col justify-center items-center">
						<div className="w-3/5">
							<Button className="w-full">Submit</Button>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
