import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";

export default function StudentForm() {
	const [formData, setFormData] = useState({
		studentName: "",
		mobileNo: "",
		email: "",
		fatherName: "",
		motherName: "",
		course: "",
		birthDate: "",
		gender: "",
		address: "",
	});

	function handleSubmit(e) {
		e.preventDefault();
		alert(`
			Student Registered Successfully!
			Name: ${formData.studentName}
			Phone No: ${formData.mobileNo}
			Email: ${formData.email}
			Father's Name: ${formData.fatherName}
			Mother's Name: ${formData.motherName}
			Course: ${formData.course}
			Date Of Birth: ${formData.birthDate}
			Gender: ${formData.gender}
			Address: ${formData.address}
			`);
	}

	function handleClear() {
		setFormData({
			studentName: "",
			mobileNo: "",
			email: "",
			fatherName: "",
			motherName: "",
			course: "",
			birthDate: "",
			gender: "",
			address: "",
		});
	}

	return (
		<>
			<Container className="mt-5">
				<Form onSubmit={handleSubmit}>
					{/* Student Name  */}
					<Form.Group className="mb-3" controlId="studentName">
						<Form.Label>Student Name</Form.Label>
						<Form.Control
							type="text"
							name="studentName"
							value={formData.studentName}
							required
							onChange={(e) =>
								setFormData({ ...formData, studentName: e.target.value })
							}
						/>
					</Form.Group>
					{/* Phone no and Email  */}
					<Row>
						<Col>
							<Form.Group className="mb-3" controlId="mobileNo">
								<Form.Label>Phone No</Form.Label>
								<Form.Control
									type="tel"
									name="mobileNo"
									value={formData.mobileNo}
									pattern="[0-9]{10}"
									required
									onChange={(e) =>
										setFormData({ ...formData, mobileNo: e.target.value })
									}
								/>
							</Form.Group>
						</Col>

						<Col>
							<Form.Group className="mb-3" controlId="email">
								<Form.Label>Email</Form.Label>
								<Form.Control
									type="email"
									name="email"
									value={formData.email}
									required
									onChange={(e) =>
										setFormData({ ...formData, email: e.target.value })
									}
								/>
							</Form.Group>
						</Col>
					</Row>
					{/* Father and Mother Name  */}
					<Row>
						<Col>
							<Form.Group className="mb-3" controlId="fatheName">
								<Form.Label>Father Name</Form.Label>
								<Form.Control
									type="text"
									name="fatheName"
									value={formData.fatherName}
									required
									onChange={(e) =>
										setFormData({ ...formData, fatherName: e.target.value })
									}
								/>
							</Form.Group>
						</Col>

						<Col>
							<Form.Group className="mb-3" controlId="motherName">
								<Form.Label>Mother Name</Form.Label>
								<Form.Control
									type="text"
									name="motherName"
									value={formData.motherName}
									required
									onChange={(e) =>
										setFormData({ ...formData, motherName: e.target.value })
									}
								/>
							</Form.Group>
						</Col>
					</Row>

					{/* Course and DOB  */}

					<Row>
						<Col>
							<Form.Group className="mb-3" controlId="course">
								<Form.Label>Select Course</Form.Label>
								<Form.Select
									name="course"
									value={formData.course}
									required
									onChange={(e) =>
										setFormData({ ...formData, course: e.target.value })
									}
								>
									<option value="">Select...</option>
									<option value="Bsc">Bsc</option>
									<option value="Bcom">Bcom</option>
									<option value="BBA">BBA</option>
									<option value="MCA">MCA</option>
								</Form.Select>
							</Form.Group>
						</Col>

						<Col>
							<Form.Group className="mb-3" controlId="birthDate">
								<Form.Label>Date Of Birth</Form.Label>
								<Form.Control
									type="date"
									name="birthDate"
									value={formData.birthDate}
									required
									onChange={(e) =>
										setFormData({ ...formData, birthDate: e.target.value })
									}
								></Form.Control>
							</Form.Group>
						</Col>
					</Row>

					{/* Gender  */}
					<Form.Group className="mb-3" controlId="gender">
						<Form.Label>Gender</Form.Label>
						<div>
							<Form.Check
								inline
								type="radio"
								name="gender"
								value="Male"
								label="Male"
								checked={formData.gender === "Male"}
								onChange={(e) =>
									setFormData({ ...formData, gender: e.target.value })
								}
								required
							></Form.Check>
							<Form.Check
								inline
								type="radio"
								name="gender"
								value="Female"
								label="Female"
								checked={formData.gender === "Female"}
								onChange={(e) =>
									setFormData({ ...formData, gender: e.target.value })
								}
							></Form.Check>
							<Form.Check
								inline
								type="radio"
								name="gender"
								value="Other"
								label="Other"
								checked={formData.gender === "Other"}
								onChange={(e) =>
									setFormData({ ...formData, gender: e.target.value })
								}
							></Form.Check>
						</div>
					</Form.Group>

					{/* Address */}
					<Form.Group className="mb-3">
						<Form.Label>Address</Form.Label>
						<Form.Control
							as="textarea"
							rows={3}
							name="address"
							value={formData.address}
							onChange={(e) =>
								setFormData({ ...formData, address: e.target.value })
							}
							required
						/>
					</Form.Group>

					<div className="d-flex justify-content-center mt-5 gap-5">
						<Button type="submit" className="btn-success w-25">
							Submit
						</Button>
						<Button
							type="button"
							className="btn-primary w-25"
							onClick={handleClear}
						>
							Clear
						</Button>
					</div>
				</Form>
			</Container>
		</>
	);
}
