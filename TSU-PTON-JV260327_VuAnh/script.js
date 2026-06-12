let countId = 0;
let tasks = [
    {
        id: -1,
        work: "Chuyển ngành",
        person: "Vũ Anh",
        deadline: "01/01/2026",
        status: "Chờ làm",
    }
]

if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"))
}

const tbodyEL = document.querySelector("tbody");

let taskEdit = null;

function renderUi(arrTask) {
    let tbodyHtml = ``;
    for (let i = 0; i < arrTask.length; i++) {
        tbodyHtml += `
            <tr>
                <td>${arrTask[i].id}</td>
                <td>${arrTask[i].work}</td>
                <td>${arrTask[i].person}</td>
                <td>${arrTask[i].deadline}</td>
                <td>${arrTask[i].status}</td>
                <td>
                <button onclick="deleteTask(${arrTask[i].id})">Xóa</button>
                </td>
                <td>
                <button onclick="editLoad(${arrTask[i].id})">Sửa</button>
                </td>
                <td></td>
            </tr>    
        `
    }
    tbodyEL.innerHTML = tbodyHtml

    if (taskEdit) {
        let formTask = document.querySelector("form");
        formTask.querySelectorAll("input")[0].value = taskEdit.work;
        formTask.querySelectorAll("input")[1].value = taskEdit.person;
        formTask.querySelectorAll("input")[2].value = taskEdit.deadline;
        const statusToSelect = formTask.querySelector(`input[name="status"][value="${taskEdit.status}"]`);
        if (statusToSelect) {
            statusToSelect.checked = true;
        }
    }
    localStorage.setItem("tasks", JSON.stringify(tasks))
}
renderUi(tasks)

function save(e) {
    e.preventDefault()

    const form = e.target;

    const inputWork = form.work.value.trim();
    const inputPerson = form.person.value.trim();
    const inputDeadline = form.deadline.trim();
    const selectedRadio = form.querySelector(`input[name="status"]:checked`);
    const inputStatus = selectedRadio ? selectedRadio.value : "waiting";

    let isValid = true;


    let formStatus = selectedRadio.value;

    let selectedStatus = ``;
    if (formStatus === "waiting") {
        selectedStatus = "Chờ làm"
    } else if (formStatus === "processing") {
        selectedStatus = "Đang làm"
    } else {
        selectedStatus = "Hoàn thành"
    }

    let newTask = {
        id: taskEdit ? taskEdit.id : countId++,
        work: form.work.value,
        person: form.person.value,
        deadline: form.deadline.value,
        status: selectedStatus
    }

    if (taskEdit) {
        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id == taskEdit.id) {
                tasks[i] = newTask;
                break
            }
        }
        taskEdit = null;
        
    } else {
        tasks.push(newTask)
    }
    
    renderUi(tasks);
    form.reset()
}

function deleteTask(taskId) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id == taskId) {
            tasks.splice(i, 1);
            break
        }
    }
    renderUi(tasks)
}

function editLoad(taskId) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id == taskId) {
            taskEdit = tasks[i];
        }
    }
    renderUi(tasks)
}

function sapXep(){
    renderUi(tasks.sort((a, b) => a.work.localeCompare(b.name)))
}