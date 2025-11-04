const workers = [
  { name: "Alice Johnson", status: "Active", department: "Engineering" },
  { name: "Bob Smith", status: "Inactive", department: "Marketing" },
  { name: "Charlie Davis", status: "Active", department: "Finance" },
  { name: "Diana Lee", status: "Active", department: "Human Resources" },
  { name: "Ethan Clark", status: "On Leave", department: "Operations" },
  { name: "Fiona White", status: "Active", department: "Engineering" },
  { name: "George Hall", status: "Inactive", department: "Sales" },
  { name: "Hannah Lewis", status: "Active", department: "Customer Support" },
  { name: "Ian Walker", status: "Active", department: "IT" },
  { name: "Julia Roberts", status: "On Leave", department: "Finance" },
  { name: "Kevin Turner", status: "Active", department: "Marketing" },
  { name: "Laura King", status: "Inactive", department: "Operations" },
  { name: "Michael Young", status: "Active", department: "Engineering" },
  { name: "Nina Scott", status: "Active", department: "Sales" },
  { name: "Oliver Adams", status: "On Leave", department: "Human Resources" }
];


const select = document.getElementById("departmentSelect");
const ul = document.getElementById("workerList");
const searchInput = document.getElementById("searchInput");
const departments = [...new Set(workers.map(w => w.department))];
departments.forEach(dep => {
  const option = document.createElement("option");
  option.value = dep;
  option.textContent = dep;
  select.appendChild(option);
});
function updateList() {
  const searchText = searchInput.value.toLowerCase();
  const selectedDep = select.value;

  const filteredWorkers = workers.filter(w => {
    const matchName = w.name.toLowerCase().includes(searchText);
    const matchDep = selectedDep === "" || w.department === selectedDep;
    return matchName && matchDep;
  });

  ul.innerHTML = "";

  if (filteredWorkers.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Uyğun nəticə tapılmadı";
    li.style.color = "gray";
    ul.appendChild(li);
  } else {
    filteredWorkers.forEach(worker => {
      const li = document.createElement("li");
      li.textContent = `${worker.name} - ${worker.status} - ${worker.department}`;
      ul.appendChild(li);
    });
  }
}
searchInput.addEventListener("input", updateList);
select.addEventListener("change", updateList);
updateList();