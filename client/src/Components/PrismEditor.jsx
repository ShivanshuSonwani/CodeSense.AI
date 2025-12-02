import { ImSpinner } from "react-icons/im";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";

// ONLY your scoped file
import "../styles/prism-editor.css";
import { useState } from "react";

function PrismEditor({ handleSubmit, loading }) {
	const [code, setCode] = useState("");

	return (
		<div className='bg-zinc-100 p-5 mb-5 shadow-md rounded-2xl '>
			<div className='code-editor p-5 min-h-96 rounded-2xl text-sm'>
				<Editor
					placeholder='Enter your code here...'
					value={code}
					onValueChange={setCode}
					highlight={(code) => highlight(code, languages.js)}
				/>
			</div>
			<button
				onClick={() => handleSubmit(code)}
				className='bg-zinc-800 text-zinc-100 font-bold px-6 py-2 mt-3 rounded-3xl w-40'>
				{loading ? (
					<span className='flex gap-2'>
						<ImSpinner
							size={22}
							className='animate-spin'
						/>
						Analysing...
					</span>
				) : (
					<span>Analyse</span>
				)}
			</button>
		</div>
	);
}

export default PrismEditor;
