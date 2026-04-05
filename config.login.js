var URL = `https://dummyjson.com/users/`;
var dados = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value
};

async function getInfo() {
    fetch(URL)
        .then(async (response) => {
            const data = await response.json();
            // data.users.forEach((users) => {
            //     console.log(users.firstName);
            // }); // Exemplo de acesso aos dados retornados
            // Aqui você pode manipular os dados recebidos da API
            console.log(data);
        })
        .catch(error => {
            console.error('Erro ao buscar os dados:', error);
        });
}