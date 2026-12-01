function openLogin() {
    if (document.getElementById("login")) return;

    const login = document.createElement("div");
    login.className = "login";
    login.id = "login";

    const titulo = document.createElement("h2");
    titulo.textContent = "Login";

    const form = document.createElement("form");

    const inputEmail = document.createElement("input");
    inputEmail.type = "email";
    inputEmail.placeholder = "Email";
    inputEmail.required = true;
    inputEmail.className = "loginInput";

    const inputSenha = document.createElement("input");
    inputSenha.type = "password";
    inputSenha.placeholder = "Password";
    inputSenha.required = true;
    inputSenha.className = "loginInput";

    const botao = document.createElement("button");
    botao.type = "submit";
    botao.className = "loginBtn";
    botao.textContent = "Sign In";

    form.append(inputEmail, inputSenha, botao);
    login.append(titulo, form);

    const sombra = document.createElement("div");
    sombra.className = "loginShadow";

    document.body.append(login, sombra);
}

function closeLogin() {
    document.getElementById("login")?.remove();
    document.querySelector(".loginShadow")?.remove();
}

const signInBtn = document.querySelector('.signInBtn');
signInBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openLogin();
});

const loginBtn = document.querySelector('.loginBtn');
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeLogin();
});