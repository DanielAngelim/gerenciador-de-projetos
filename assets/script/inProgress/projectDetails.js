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

function addInfo(project, addFunctionsToo=true){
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

    if (addFunctionsToo) addFunctions(project, project.functionList);
}

function addFunctions(project, functions){
    const lista = document.querySelector('ul');
    lista.innerHTML = '';
    let cont = 1;
    functions.forEach(funcName => {
        const funcao = document.createElement('li');
        funcao.id = 'funcao'+cont;
        funcao.classList.add("linhaFuncao");

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.name = 'funcao'+cont;
        input.id = 'check'+cont;
        input.addEventListener('change', () => {
            if (input.checked){
                project.markFunctionAsCompleted(funcName);
            }
            else {
                project.markFunctionAsPendent(funcName);
            }
        })

        const deleteBtn = document.createElement('button');
        deleteBtn.addEventListener('click', () => deleteFuncion(funcName, funcao));
        deleteBtn.innerHTML = '<i class="fa fa-trash" aria-hidden="true" id="trashIcon"></i>';

        const functionName = document.createElement('label');
        functionName.setAttribute('for', ('check'+cont));
        functionName.innerText = " "+ funcName;

        funcao.appendChild(input);
        funcao.appendChild(functionName);
        funcao.appendChild(deleteBtn)
        lista.appendChild(funcao);
        cont++;
    });
}

function deleteFuncion(projectFunction, functionCard){
    project.deleteFunction(projectFunction);
    functionCard.remove();
}

const id = new URLSearchParams(location.search).get("id");
const project = projectList.find(p => String(p.id) === id);

addInfo(project);

const infoBtn = document.querySelector("#infoBtn");
const functionsBtn = document.querySelector("#functionsBtn");
infoBtn.addEventListener('click', () => sectionToggle('info'));
functionsBtn.addEventListener('click', () => sectionToggle('functions'));