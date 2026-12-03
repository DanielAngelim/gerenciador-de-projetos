class Project {
    constructor({id=null, name, languages, gitHubLink, description, expectedDate, functionList}) {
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
}