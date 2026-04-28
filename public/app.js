function mostrarMensagem(texto, tipo) {
    const msg = document.getElementById('mensagem');

    msg.style.display = 'block';
    msg.innerText = texto;
    msg.className = tipo;

    setTimeout(() => {
        msg.style.display = 'none';
    }, 3000);
}

let editandoId = null;

async function carregarLivros() {
    const res = await fetch('/livros');
    const livros = await res.json();

    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    livros.forEach(livro => {
        lista.innerHTML += `
            <li>
                ${livro.titulo} - ${livro.autor}

                <button onclick="prepararEdicao(${livro.id}, '${livro.titulo}', '${livro.autor}')">
                    ✏️
                </button>

                <button onclick="deletarLivro(${livro.id})">❌</button>
            </li>
        `;
    });
}

async function adicionarLivro() {
    const titulo = document.getElementById('titulo').value;
    const autor = document.getElementById('autor').value;

    if (!titulo || !autor) {
        alert("Preencha todos os campos");
        return;
    }

    // 👉 se estiver editando
    if (editandoId) {
        await fetch(`/livros/${editandoId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, autor })
        });

        editandoId = null;
        document.querySelector('button').innerText = "Adicionar";
    } else {
        // criar novo
        await fetch('/livros', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, autor })
        });
    }

    document.getElementById('titulo').value = '';
    document.getElementById('autor').value = '';

    carregarLivros();
}

function prepararEdicao(id, titulo, autor) {
    document.getElementById('titulo').value = titulo;
    document.getElementById('autor').value = autor;

    editandoId = id;

    document.querySelector('button').innerText = "Salvar edição";
}

async function deletarLivro(id) {
    await fetch(`/livros/${id}`, {
        method: 'DELETE'
    });

    carregarLivros();
}

carregarLivros();