class Student {
	constructor(id, name, age, course) {
		this.id = id;
		this.name = name;
		this.age = age;
		this.course = course;
	}
	introduce() {
		return `Hi my name is ${this.name}, I am ${this.age} years old and I am enrolled in ${this.course}.`;
	}
}

class Instructor {
	constructor(id, name, subject) {
		this.id = id;
		this.name = name;
		this.subject = subject;
	}
	teach() {
		return `I am ${this.name} and I teach ${this.subject}`;
	}
}


function fetchDataWithPromises() {
	return fetch('data/students.json')
		.then(response => response.json())
		.then(data => {
			console.log('Promise .then version:', data);
			return data;
		});
}


async function fetchDataWithAsyncAwait() {
	const response = await fetch('data/students.json');
	const data = await response.json();
	console.log('Async/Await version:', data);
	return data;
}


function displayData(data) {
	const output = document.getElementById('output');
	let html = '';


	html += '<h2>Students</h2><ul>';
	data.students.forEach(student => {
		const highlight = student.age > 21 ? 'class="bold"' : '';
		html += `<li ${highlight}>${student.name} (${student.age}) - ${student.course}</li>`;
	});
	html += '</ul>';


	html += '<h2>Courses</h2><ul>';
	data.courses.forEach(course => {
		html += `<li><strong>${course.title}</strong>: ${course.description}</li>`;
	});
	html += '</ul>';


	html += '<h2>Instructors</h2><ul>';
	data.instructors.forEach(instr => {
		html += `<li>${instr.name} - ${instr.subject}</li>`;
	});
	html += '</ul>';

	
	html += '<h2>Student to Course</h2><ul>';
	data.students.forEach(student => {
		const course = data.courses.find(c => c.title === student.course);
		html += `<li>${student.name} → ${student.course}: ${course ? course.description : ''}</li>`;
	});
	html += '</ul>';

	html += '<h2>Course to Instructor</h2><ul>';
	Object.entries(data.courseInstructors).forEach(([course, instructor]) => {
		html += `<li>${course} → taught by ${instructor}</li>`;
	});
	html += '</ul>';

	output.innerHTML = html;
}


function createObjects(data) {

	const students = data.students.slice(0, 3).map(s => new Student(s.id, s.name, s.age, s.course));
	const instructors = data.instructors.slice(0, 2).map(i => new Instructor(i.id, i.name, i.subject));

	students.forEach(s => console.log(s.introduce()));
	instructors.forEach(i => console.log(i.teach()));
}


fetchDataWithPromises().then(data => {
	createObjects(data);
	displayData(data);

	fetchDataWithAsyncAwait();
});
