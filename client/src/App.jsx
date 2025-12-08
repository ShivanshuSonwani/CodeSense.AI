import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import CodeReview from "./CodeReview";

function App() {
	return (
		<Routes>
			<Route
				path='/'
				element={<Home />}
			/>
			<Route
				path='/CodeReview'
				element={<CodeReview />}
			/>
			<Route />
		</Routes>
	);
}

export default App;
