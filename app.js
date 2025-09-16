let amigos = [];

function adicionarAmigo() {
    let amigo = document.getElementById('amigo');
    let lista = document.getElementById('listaAmigos');


    if (amigo.value.trim() == '') {
        alert('Por favor, digite um nome válido.');
        amigo.value = '';
        return;
    }

    amigos.push(amigo.value.trim());

    lista.innerHTML = `<li>${amigos.join('</li><li>')}</li>`;

    amigo.value = '';
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para fazer o sorteio.');
        return;
    }

    embaralhar(amigos);

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        let amigoSorteado = (i === amigos.length - 1) ? amigos[0] : amigos[i + 1];
        resultado.innerHTML += `<li>${amigos[i]} 🎁 ${amigoSorteado}</li>`;
    }
}

function embaralhar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
}













