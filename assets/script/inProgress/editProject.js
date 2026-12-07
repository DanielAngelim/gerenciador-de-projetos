function editSectionToggle(secao) {
    const editInfoBtn = document.querySelector("#editInfoBtn");
    const editFunctionsBtn = document.querySelector("#editFunctionsBtn");
    const editInfoSec = document.querySelector("#editInfo");
    const editFunctionsSec = document.querySelector("#editFunctions");

    const emInfo = secao === 'info';
    editInfoSec.classList.toggle('hidden', !emInfo);
    editFunctionsSec.classList.toggle('hidden', emInfo);
    editInfoBtn.classList.toggle('active', emInfo);
    editFunctionsBtn.classList.toggle('active', !emInfo);
}

function openEditSection() {
    const editForm = document.querySelector('.editProjectForm');
    const shadow = document.querySelector('.shadow ');
    editForm.style.display = 'flex';
    shadow.style.display = 'block';

    uploadInfo(project);
}

function uploadInfo(project) {
    const projectName = document.querySelector('#projectNameInput');
    const languages = document.querySelector('#projectLanguagesInput');
    const link = document.querySelector('#projectGitHubLinkInput');
    const date = document.querySelector('#projectExpectedDateInput');
    const description = document.querySelector('#projectDescriptionInput');
    const functions = document.querySelector('#projectFunctionListInput');

    projectName.value = project.name;
    languages.value = project.languages;
    link.value = project.gitHubLink;
    date.value = project.expectedDate;
    description.value = project.description;
    const functionList = project.functionList
    for (let i = 0; i < (functionList.length-1); i++) {
        functions.value += functionList[i] + ', ';
    }
    functions.value += functionList[functionList.length-1];
}

function closeEditForm(event) {
    if (event) event.preventDefault();
    const editForm = document.querySelector('.editProjectForm');
    const shadow = document.querySelector('.shadow ');
    editForm.style.display = 'none';
    shadow.style.display = 'none';
    editForm.reset();
}

function saveInfo(event) {
    event.preventDefault();
    const projectName = document.querySelector('#projectNameInput').value;
    const languages = document.querySelector('#projectLanguagesInput').value;
    const link = document.querySelector('#projectGitHubLinkInput').value;
    const date = document.querySelector('#projectExpectedDateInput').value;
    const description = document.querySelector('#projectDescriptionInput').value;
    const functionList = document.querySelector('#projectFunctionListInput').value.split(',').map(func => func.trim());

    project.name = projectName;
    project.languages = languages;
    project.gitHubLink = link;
    project.expectedDate = date;
    project.description = description;
    project.addFunctions(functionList);
    closeEditForm(event);
    addInfo(project);
}

function completeProject() {
    project.completeProject();
    closeModal();
    closeEditForm(null);
    console.log(project);
}

function alertCompleteProject(event) {
    event.preventDefault();
    const modal = document.querySelector('#modalCompleteProject');
    const confirmBtn = document.querySelector('#confirmBtn');
    const cancelBtn = document.querySelector('#cancelBtn');
    const shadow = document.querySelector('.shadow');

    modal.style.display = 'flex';
    shadow.style.zIndex = 15;
    confirmBtn.addEventListener('click', completeProject);
    cancelBtn.addEventListener('click', closeModal);
}

function closeModal() {
    const modal = document.querySelector('#modalCompleteProject');
    const shadow = document.querySelector('.shadow');
    modal.style.display = 'none';
    shadow.style.zIndex = 5;
}

console.log(project);

const editBtn = document.querySelector('.editBtn');
const editInfoBtn = document.querySelector("#editInfoBtn");
const editFunctionsBtn = document.querySelector("#editFunctionsBtn");
const closeBtn = document.querySelector('.closeBtn');
const saveBtn = document.querySelector('#saveBtn');
const completeBtn = document.querySelector('#completeProjectBtn');

editBtn.addEventListener('click', openEditSection);
editInfoBtn.addEventListener('click', () => editSectionToggle('info'));
editFunctionsBtn.addEventListener('click', () => editSectionToggle('functions'));
closeBtn.addEventListener('click', (e) => closeEditForm(e));
saveBtn.addEventListener('click', (e) => saveInfo(e));
completeBtn.addEventListener('click', (e) => alertCompleteProject(e));