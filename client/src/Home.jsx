import { FaCode, FaCheck } from "react-icons/fa6";
import { FiZap, FiShield } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Home() {
	return (
		<>
			<main className='my-20 max-w-7xl flex flex-col items-center justify-center gap-5'>
				<h1 className='text-5xl md:text-6xl font-bold inline-flex gap-5'>
					<FaCode />
					Code Sense AI
				</h1>
				<p className='text-xl md:text-2xl py-6'>
					AI-powered code reviews that catch bugs, improve quality, and
					accelerate your development workflow.
				</p>
				<button className='bg-zinc-800 text-zinc-100 font-bold text-lg px-10 py-4 mb-20 rounded-full shadow-xl transform hover:scale-105 transition-all duration-200 cursor-pointer'>
					<Link to='/CodeReview'>Get Started Free</Link>
				</button>

				<div className='grid md:grid-cols-2 lg:grid-cols-3 justify-center gap-6'>
					<div className='shadow-2xl rounded-xl p-6 text-center'>
						<div className='bg-zinc-800 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4'>
							<FiZap className='w-6 h-6 text-zinc-100' />
						</div>
						<h3 className='text-xl font-semibold  mb-2'>Instant Reviews</h3>
						<p className=''>
							Get comprehensive code reviews in seconds, not hours
						</p>
					</div>
					<div className='shadow-2xl rounded-xl p-6 text-center'>
						<div className='bg-zinc-800 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4'>
							<FiShield className='w-6 h-6 text-zinc-100' />
						</div>
						<h3 className='text-xl font-semibold  mb-2'>Security Focused</h3>
						<p className=''>
							Detect vulnerabilities and security issues automatically
						</p>
					</div>
					<div className='shadow-2xl rounded-xl p-6 text-center'>
						<div className='bg-zinc-800 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4'>
							<FaCheck className='w-6 h-6 text-zinc-100' />
						</div>
						<h3 className='text-xl font-semibold  mb-2'>Best Practices</h3>
						<p className=''>
							Learn from suggestions based on industry standards
						</p>
					</div>
				</div>
			</main>
		</>
	);
}
