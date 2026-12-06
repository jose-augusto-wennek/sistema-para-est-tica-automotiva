const API_URL = 'http://127.0.0.1:3000';

// Busca dados na API
async function buscarDados(recurso) {
    const resposta = await fetch(`${API_URL}/${recurso}`);

    if (!resposta.ok) {
        throw new Error('Não foi possível carregar os dados.');
    }

    return await resposta.json();
}

// Salva dados na API
async function salvarDados(recurso, dados) {
    const resposta = await fetch(`${API_URL}/${recurso}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
        throw new Error('Não foi possível salvar os dados.');
    }

    return await resposta.json();
}