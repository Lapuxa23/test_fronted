const students = [
    {
        id: 1,
        name: "Tom",
        age: 18,
        city: "Bishkek",
        grades: [5, 4, 3, 5],
        hobbies: ["football", "gaming"],
        isGraduated: false
    },
    {
        id: 2,
        name: "Anna",
        age: 20,
        city: "Osh",
        grades: [3, 2, 4, 3],
        hobbies: ["reading", "painting", "yoga"],
        isGraduated: true
    },
    {
        id: 3,
        name: "Bob",
        age: 19,
        city: "Karakol",
        grades: [5, 5, 5, 4],
        hobbies: [],
        isGraduated: false
    },
    {
        id: 4,
        name: "Lisa",
        age: 22,
        city: "Bishkek",
        grades: [4, 5, 5, 5],
        hobbies: ["volleyball", "travel"],
        isGraduated: true
    },
    {
        id: 5,
        name: "John",
        age: 21,
        city: "Talas",
        grades: [2, 3, 2, 4],
        hobbies: ["movies", "football"],
        isGraduated: false
    },
    {
        id: 6,
        name: "Mila",
        age: 23,
        city: "Osh",
        grades: [5, 4, 4, 5],
        hobbies: ["reading", "cooking"],
        isGraduated: true
    },
    {
        id: 7,
        name: "Alex",
        age: 19,
        city: "Naryn",
        grades: [3, 3, 4, 3],
        hobbies: ["music", "football"],
        isGraduated: false
    },
    {
        id: 8,
        name: "Kate",
        age: 20,
        city: "Bishkek",
        grades: [4, 4, 5, 5],
        hobbies: ["dance", "photography"],
        isGraduated: true
    },
    {
        id: 9,
        name: "Nick",
        age: 18,
        city: "Talas",
        grades: [5, 5, 4, 5],
        hobbies: ["gaming", "reading"],
        isGraduated: false
    },
    {
        id: 10,
        name: "Sara",
        age: 21,
        city: "Osh",
        grades: [4, 5, 3, 4],
        hobbies: ["travel", "yoga"],
        isGraduated: true
    }
];


function renderStudents() {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';

    students.forEach(student => {
        const card = document.createElement('div');
        card.className = 'card';

        const statusClass = student.isGraduated ? 'status-graduated' : 'status-studying';

        const hobbiesHTML = student.hobbies.length > 0
            ? student.hobbies.map(hobby => `<span class="hobby-tag">${hobby}</span>`).join('')
            : '<span class="no-hobbies">Нет хобби</span>';

        const gradesHTML = student.grades.map(grade => `<span class="grade-badge">${grade}</span>`).join('');

        card.innerHTML = `
      <div class="card-header">
        <div class="card-name">${student.name}</div>
        <div class="status-indicator ${statusClass}"></div>
      </div>
      <div class="card-info">
        <strong>Возраст:</strong> ${student.age} лет
      </div>
      <div class="card-info">
        <strong>Город:</strong> ${student.city}
      </div>
      <div class="card-info">
        <strong>Оценки:</strong>
        <div class="grades">${gradesHTML}</div>
      </div>
      <div class="card-info">
        <strong>Хобби:</strong>
        <div class="hobbies">${hobbiesHTML}</div>
      </div>
    `;

        container.appendChild(card);
    });
}

document.getElementById('searchBtn').addEventListener('click', function() {
    const searchName = document.getElementById('searchInput').value.trim();

    if (!searchName) {
        alert('Пожалуйста, введите имя студента');
        return;
    }

    const index = students.findIndex(student =>
        student.name.toLowerCase() === searchName.toLowerCase()
    );

    if (index !== -1) {
        alert(`Студент найден! Индекс в массиве: ${index}`);
    } else {
        alert('Пользователь не найден');
    }
});

document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('searchBtn').click();
    }
});

console.log('=== Задание 1: Массив имён студентов ===');
const studentNames = students.map(student => student.name);
console.log(studentNames);

console.log('\n=== Задание 2: Студенты не более 19 лет ===');
const youngStudents = students.filter(student => student.age <= 19);
console.log(youngStudents);

console.log('\n=== Задание 3: Студенты с id, name и средним баллом ===');
const studentsWithAvgGrade = students.map(student => {
    const avgGrade = student.grades.reduce((sum, grade) => sum + grade, 0) / student.grades.length;
    return {
        id: student.id,
        name: student.name,
        grade: avgGrade
    };
});
console.log(studentsWithAvgGrade);

console.log('\n=== Задание 4: Разница в возрасте ===');
const ages = students.map(student => student.age);
const minAge = Math.min(...ages);
const maxAge = Math.max(...ages);
const ageDifference = maxAge - minAge;
console.log(`Самый младший: ${minAge} лет`);
console.log(`Самый старший: ${maxAge} лет`);
console.log(`Разница в возрасте: ${ageDifference} лет`);


console.log('\n=== Задание 5: Количество выпустившихся студентов ===');
const graduatedCount = students.filter(student => student.isGraduated).length;
console.log(`Количество студентов, успешно отучившихся: ${graduatedCount}`);

console.log('\n=== Задание 6: Перевёрнутый массив студентов ===');
const reversedStudents = [...students].reverse();
console.log(reversedStudents);


renderStudents();