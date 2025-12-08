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

	const sampleCode1 = `
	useEffect(() => {
  		document.title = \`Count: \${count}\`;
	}, []); // ← Missing 'count' dependency!`;

	const sampleCode2 = `
	function parseJson(data: any) {
  		return JSON.parse(data);
	}

	const result = parseJson(userInput); // No type safety!`;

	const sampleCode3 = `
	function calculateTotal(items) {
		let total = 0;
		for (let i = 0; i <= items.length; i++) {
    		total += items[i].price;
  		}
  	return total;
	}`;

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
			<div className='flex justify-between'>
				<button
					onClick={() => handleSubmit(code)}
					className='bg-zinc-800 text-zinc-100 font-bold px-6 py-2 mt-3 rounded-3xl w-40 cursor-pointer active:scale-95'>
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
				<div className='flex gap-3 justify-end'>
					<button
						className='text-zinc-800 border-2 border-zinc-800 font-semibold px-4 py-2 mt-3 rounded-3xl cursor-pointer active:scale-95'
						onClick={() => {
							setCode(sampleCode1);
						}}>
						Example 1
					</button>
					<button
						className='text-zinc-800 border-2 border-zinc-800 font-semibold px-4 py-2 mt-3 rounded-3xl cursor-pointer active:scale-95'
						onClick={() => {
							setCode(sampleCode2);
						}}>
						Example 2
					</button>
					<button
						className='text-zinc-800 border-2 border-zinc-800 font-semibold px-4 py-2 mt-3 rounded-3xl cursor-pointer active:scale-95'
						onClick={() => {
							setCode(sampleCode3);
						}}>
						Example 3
					</button>
				</div>
			</div>
		</div>
	);
}

export default PrismEditor;
