// Open the form to add a new project
function openFormAddProject() {
    const form = document.querySelector('.addProjectForm');
    form.style.display = 'flex';
    const shadow = document.querySelector('.shadow');
    shadow.style.display = 'block';

    const infoBtn = document.querySelector('.infoBtn');
    const functionsBtn = document.querySelector('.functionsBtn');
    const submitBtn = document.querySelector('.addProjectForm .submitBtn');

    infoBtn.addEventListener('click', () => sectionToggle('info'));
    functionsBtn.addEventListener('click', () => sectionToggle('functions'));
    submitBtn.addEventListener('click', submitNewProject);
}
// Toggle between the info and functions sections of the form
function sectionToggle(secao) {
    const infoSec = document.querySelector('.addProjectForm .info');
    const functionsSec = document.querySelector('.addProjectForm .functions');
    const infoBtn = document.querySelector('.infoBtn');
    const functionsBtn = document.querySelector('.functionsBtn');

    const emInfo = secao === 'info';
    infoSec.classList.toggle('hidden', !emInfo);
    functionsSec.classList.toggle('hidden', emInfo);
    infoBtn.classList.toggle('active', emInfo);
    functionsBtn.classList.toggle('active', !emInfo);
}
// Handle the submission of a new project
function submitNewProject(event) {
    event.preventDefault();
    const name = document.querySelector('#projectName').value;
    if (!name) {
        alert('Por favor, preencha o nome do projeto.');
        return;
    }
    const languages = document.querySelector('#projectLanguages').value;
    const gitHubLink = document.querySelector('#projectGitHubLink').value;
    const expectedDate = document.querySelector('#projectExpectedDate').value;
    const description = document.querySelector('#projectDescription').value;
    const functionList = document.querySelector('#projectFunctionList').value.split(',').map(func => func.trim());
    const project = new Project({
        name: name,
        languages: languages,
        gitHubLink: gitHubLink,
        description: description,
        expectedDate: expectedDate,
        functionList: functionList
    });
    addProjectInProgress({event, project});
    projectList.add(project);
    projectCont++;
}
// Add a new project card to the main section
function addProjectInProgress({event, project}) {
    if (event) event.preventDefault();
    if (document.querySelector('#defaultText')) {
        document.querySelector('#defaultText').remove();
    }
    const card = document.createElement('div');
    card.classList.add('projectCard');

    const descriptionDiv = document.createElement('div');
    descriptionDiv.classList.add('description');

    const title = document.createElement('h2');
    title.textContent = project.name;

    const languages = document.createElement('p');
    languages.textContent = `Linguagens: ${project.languages}`;

    descriptionDiv.appendChild(title);
    descriptionDiv.appendChild(languages);
    card.appendChild(descriptionDiv);

    const percentageDiv = document.createElement('div');
    percentageDiv.classList.add('percentageDiv');
    card.appendChild(percentageDiv);

    const percentage = document.createElement('p');
    percentage.textContent = `${project.calculateProgress().toFixed(1)}%`;
    percentageDiv.appendChild(percentage);
    card.addEventListener('click', () => {
        window.location.href = `projectInProgressDetails.html?id=${project.id}`;
    });
    document.querySelector('.projectsContainer').appendChild(card);
    if (event) closeForm(event);
}
// Close the form and reset its fields
function closeForm(event) {
    event.preventDefault();
    const form = document.querySelector('.addProjectForm');
    form.style.display = 'none';
    const shadow = document.querySelector('.shadow');
    shadow.style.display = 'none';
    form.reset();
}

let adictedProject = 0;
while (adictedProject<projectCont){
    project = projectList[adictedProject];
    if (project.status == 'In Progress'){
        addProjectInProgress({event: null, project: project});
    }
    adictedProject++;
}

const addProjectBtn = document.querySelector('#addProjectBtn');
addProjectBtn.addEventListener('click', openFormAddProject);
const closeBtn = document.querySelector('.closeBtn');
closeBtn.addEventListener('click', closeForm);
const shadow = document.querySelector('.shadow');
shadow.addEventListener('click', closeForm);