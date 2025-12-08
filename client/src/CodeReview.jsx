import { useState } from "react";
import ReactMarkdown from "./Components/ReactMarkdown";
import PrismEditor from "./Components/PrismEditor";

const api = import.meta.env.VITE_API_URL || "http://localhost:8000";

function CodeReview() {
	const [review, setReview] = useState("");
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (code) => {
		if (!code.trim()) {
			alert("Please enter some code to review!");
			return;
		}

		try {
			setLoading(true);

			const res = await fetch(`${api}/api/review`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ code }),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.error || "Something went wrong");
			}

			// console.log(data.review);

			setReview(data.review);
		} catch (error) {
			console.log(error);
			setReview(`❌ Error: ${error.message}`);
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			<header className=''>
				<h1 className='text-5xl font-bold py-5'>CodeSense.AI</h1>
			</header>

			{/* Input */}

			<PrismEditor
				handleSubmit={handleSubmit}
				loading={loading}
			/>

			{/* Output */}

			<ReactMarkdown content={review} />
		</>
	);
}

export default CodeReview;
