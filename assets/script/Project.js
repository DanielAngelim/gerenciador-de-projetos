class Project {
    constructor({id=projectCont, name, languages, gitHubLink, description, expectedDate, functionList}) {
        this.id = id;
        this.name = name;
        this.languages = languages;
        this.gitHubLink = gitHubLink;
        this.description = description;
        this.expectedDate = expectedDate;
        this.functionList = functionList;
        this.startDate = new Date();
        this.status = 'In Progress';
        this.completedFunctions = [];
    }

    markFunctionAsCompleted(func) {
        if (this.functionList.includes(func) && !this.completedFunctions.includes(func)) {
            this.completedFunctions.push(func);
        }
    }

    markFunctionAsPendent(func) {
        if (this.completedFunctions.includes(func)){
            this.functionList.push(func);
            this.completedFunctions.pop(func);
        }
    }

    calculateProgress() {
        if (this.functionList.length === 0) return 0;
        return (this.completedFunctions.length / this.functionList.length) * 100;
    }

    calculateDaysRemaining() {
        const expected = new Date(this.expectedDate);
        const today = new Date();
        const timeDiff = expected - today;
        return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    }

    calculateDaysElapsed() {
        const today = new Date();
        const timeDiff = today - this.startDate;
        return Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    }

    addFunctions(functions){
        functions.forEach(func => {
            if(!this.functionList.includes(func)){
                this.functionList.push(func);
            }
        });
    }

    deleteFunction(func){
        if(this.functionList.includes(func)){
            this.functionList = this.functionList.filter((item) => item != func);
        }
    }

    completeProject(){
        this.status = 'Completed';
    }
}

const projectList = [];
let projectCont = 3;

const project1 = new Project({
    id: 1,
    name: 'Projeto 1',
    languages: 'Python, JavaScript',
    gitHubLink: 'https://google.com',
    description: 'Projeto teste',
    expectedDate: '6 meses',
    functionList: ['Função 1', 'Função 2', 'Função 3']
})

projectList.push(project1);

const project2 = new Project({
    id: 2,
    name: 'Projeto 2',
    languages: 'Python, JavaScript',
    gitHubLink: 'https://google.com',
    description: 'Projeto teste',
    expectedDate: '6 meses',
    functionList: ['Função 1', 'Função 2', 'Função 3']
})
project1.completeProject()
projectList.push(project2);

const project3 = new Project({
    id: 3,
    name: 'Projeto 3',
    languages: 'Python, JavaScript',
    gitHubLink: 'https://google.com',
    description: 'Projeto teste',
    expectedDate: '6 meses',
    functionList: ['Função 1', 'Função 2', 'Função 3']
})

projectList.push(project3);