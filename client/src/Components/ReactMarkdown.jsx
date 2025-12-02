import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";

function ReactMarkdown({ content }) {
	return (
		<div className='h-full p-5 bg-zinc-100 shadow-md rounded-2xl'>
			{content ? (
				<div className=' prose max-w-none'>
					<Markdown
						remarkPlugins={[remarkGfm]}
						rehypePlugins={[rehypeRaw, rehypeHighlight]}>
						{content}
					</Markdown>
				</div>
			) : (
				<div>No Review yet.</div>
			)}
		</div>
	);
}

export default ReactMarkdown;
