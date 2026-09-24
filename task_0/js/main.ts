interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const student1: Student = {
  firstName: "John",
  lastName: "Doe",
  age: 25,
  location: "London",
};

const student2: Student = {
  firstName: "Jane",
  lastName: "Smith",
  age: 30,
  location: "Paris",
};

const studentsList: Student[] = [student1, student2];
const table: HTMLTableElement = document.createElement("table");

table.innerHTML = `
  <thead>
    <tr>
      <th>First Name</th>
      <th>Location</th>
    </tr>
  </thead>
  <tbody></tbody>
`;

const tableBody: HTMLTableSectionElement = table.querySelector("tbody") as HTMLTableSectionElement;

studentsList.forEach((student: Student): void => {
  const row: HTMLTableRowElement = tableBody.insertRow();
  const firstNameCell: HTMLTableCellElement = row.insertCell();
  const locationCell: HTMLTableCellElement = row.insertCell();

  firstNameCell.textContent = student.firstName;
  locationCell.textContent = student.location;
});

document.body.appendChild(table);
