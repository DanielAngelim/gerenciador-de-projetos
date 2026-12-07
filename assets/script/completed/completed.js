function addProjectCompleted(project){
    if (document.querySelector('#defaultText')) {
        document.querySelector('#defaultText').remove();
    }

    const card = document.createElement('div');
    card.classList.add('projectCard');

    const descriptionDiv = document.createElement('div');
    descriptionDiv.classList.add('description');
    
    descriptionDiv.innerHTML = `<h2>${project.name}</h2><p>Languages: ${project.languages}</p>`

    const image = document.createElement('div');
    image.classList.add('img');

    card.appendChild(descriptionDiv);
    card.appendChild(image);
    card.addEventListener('click', () =>{
        window.location.href = `projectCompletedDetails.html?id=${project.id}`;
    })
    document.querySelector('.projectContainer').appendChild(card);
}

let adictedProject = 0;
while (adictedProject<projectCont){
    project = projectList[adictedProject];
    if (project.status == 'Completed'){
        addProjectCompleted(project);
    }
    adictedProject++;
}