function sectionToggle(secao){
    const infoBtn = document.querySelector("#infoBtn");
    const functionsBtn = document.querySelector("#functionsBtn");
    const infoSec = document.querySelector("#info");
    const functionsSec = document.querySelector("#functions");

    const emInfo = secao === 'info';
    infoSec.classList.toggle('hidden', !emInfo);
    functionsSec.classList.toggle('hidden', emInfo);
    infoBtn.classList.toggle('active', emInfo);
    functionsBtn.classList.toggle('active', !emInfo);
}

function addInfo(project){
    const projectName = document.querySelector('#projectName');
    const languages = document.querySelector('#projectLanguages');
    const link = document.querySelector('#projectGitHubLink');
    const date = document.querySelector('#projectExpectedDate');
    const description = document.querySelector('#projectDescription');

    projectName.innerText = project.name;
    languages.innerText = project.languages;
    link.innerText = project.gitHubLink;
    link.setAttribute('href',project.gitHubLink);
    date.innerText = project.expectedDate;
    description.innerText = project.description;
    addFunctions(project, project.functionList);
}

function addFunctions(project, functions){
    const lista = document.querySelector('ul');
    let cont = 1;
    functions.forEach(func => {
        const funcao = document.createElement('li');
        funcao.id = 'funcao'+cont;

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.name = 'funcao'+cont;
        input.id = 'check'+cont;
        input.addEventListener('change', () => {
            if (input.checked){
                project.markFunctionAsCompleted(func);
                console.log(project);
            }
            else {
                project.markFunctionAsPendent(func);
                console.log(project);
            }
        })

        const functionName = document.createElement('label');
        functionName.setAttribute('for', ('check'+cont));
        functionName.innerText = " "+ func;

        funcao.appendChild(input);
        funcao.appendChild(functionName);
        lista.appendChild(funcao);
        cont++;
    });
}

const functions = ['Login', 'Cadastro','Outros'];
const project = new Project({
    name: 'Projeto1',
    languages: 'Python, JavaScript',
    gitHubLink: 'https://google.com',
    description: 'shirfiorengvb',
    expectedDate: '6 meses',
    functionList: functions,
});
addInfo(project);

const infoBtn = document.querySelector("#infoBtn");
const functionsBtn = document.querySelector("#functionsBtn");
infoBtn.addEventListener('click', () => sectionToggle('info'));
functionsBtn.addEventListener('click', () => sectionToggle('functions'));