import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import StudentForm from "./StudentForm";
import { Container } from "react-bootstrap";

function App() {
	return (
		<>
			<Container className=" my-5 p-5 bg-light rounded shadow">
				<h1 className="text-center">Student Registration Form</h1>
				<StudentForm />
			</Container>
		</>
	);
}

export default App;
