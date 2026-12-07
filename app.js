const CHAVES = {
    plantas: "verdelar_plantas",
    tarefas: "verdelar_tarefas",
    diario: "verdelar_diario"
};

function ler(chave) {
    try {
        return JSON.parse(localStorage.getItem(chave)) || [];
    } catch {
        return [];
    }
}

function salvar(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

function gerarId() {
    return Date.now().toString() + Math.random().toString(16).slice(2);
}

function dataAtual() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

function mostrarMensagem(texto) {
    alert(texto);
}

function cadastrarPlanta(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const especie = document.getElementById("especie").value.trim();
    const frequencia = Number(document.getElementById("frequencia").value);
    const luz = document.getElementById("luz").value;
    const observacoes = document.getElementById("observacoes").value.trim();
    const fotoInput = document.getElementById("foto");

    if (!nome || !especie || !frequencia || frequencia < 1) {
        mostrarMensagem("Preencha os campos obrigatórios corretamente.");
        return;
    }

    const concluir = (foto) => {
        const plantas = ler(CHAVES.plantas);

        const planta = {
            id: gerarId(),
            nome,
            especie,
            frequencia,
            luz,
            observacoes,
            foto,
            cadastro: dataAtual()
        };

        plantas.push(planta);
        salvar(CHAVES.plantas, plantas);

        mostrarMensagem("Planta cadastrada com sucesso!");
        window.location.href = "plantas.html";
    };

    if (fotoInput.files && fotoInput.files[0]) {
        const arquivo = fotoInput.files[0];

        if (!arquivo.type.startsWith("image/")) {
            mostrarMensagem("Selecione um arquivo de imagem.");
            return;
        }

        if (arquivo.size > 2 * 1024 * 1024) {
            mostrarMensagem("A imagem deve ter no máximo 2 MB.");
            return;
        }

        const leitor = new FileReader();

        leitor.onload = () => concluir(leitor.result);
        leitor.onerror = () => mostrarMensagem("Não foi possível ler a imagem.");
        leitor.readAsDataURL(arquivo);
    } else {
        concluir("");
    }
}

function listarPlantas() {
    const area = document.getElementById("listaPlantas");
    if (!area) return;

    const plantas = ler(CHAVES.plantas);

    if (plantas.length === 0) {
        area.innerHTML = '<p class="vazio">Nenhuma planta cadastrada ainda.</p>';
        return;
    }

    area.innerHTML = plantas.map(planta => `
        <article class="item">
            <h3>🌿 ${escapar(planta.nome)}</h3>
            ${planta.foto ? `<img src="${planta.foto}" alt="Foto de ${escapar(planta.nome)}">` : ""}
            <p><strong>Espécie:</strong> ${escapar(planta.especie)}</p>
            <p><strong>Rega:</strong> A cada ${planta.frequencia} dia(s)</p>
            <p><strong>Iluminação:</strong> ${escapar(planta.luz)}</p>
            <p><strong>Observações:</strong> ${escapar(planta.observacoes || "Nenhuma")}</p>
           <div class="acoes">
    <button onclick="editarPlanta('${planta.id}')">Editar</button>
    <button onclick="agendarRega('${planta.id}')">Agendar rega</button>
    <button class="excluir" onclick="excluirPlanta('${planta.id}')">Excluir planta</button>
</div>
        </article>
    `).join("");
}

function escapar(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}


function editarPlanta(id) {
    const plantas = ler(CHAVES.plantas);

    const indice = plantas.findIndex(planta => planta.id === id);

    if (indice === -1) {
        mostrarMensagem("Planta não encontrada.");
        return;
    }

    const planta = plantas[indice];

    const nome = prompt("Nome da planta:", planta.nome);
    if (nome === null) return;

    const especie = prompt("Espécie da planta:", planta.especie);
    if (especie === null) return;

    const frequenciaTexto = prompt(
        "A cada quantos dias deseja regar?",
        String(planta.frequencia)
    );
    if (frequenciaTexto === null) return;

    const luz = prompt(
        "Informação de iluminação:",
        planta.luz || ""
    );
    if (luz === null) return;

    const observacoes = prompt(
        "Observações sobre os cuidados:",
        planta.observacoes || ""
    );
    if (observacoes === null) return;

    const frequencia = Number(frequenciaTexto);

    if (
        !nome.trim() ||
        !especie.trim() ||
        !Number.isInteger(frequencia) ||
        frequencia < 1
    ) {
        mostrarMensagem("Preencha os dados corretamente. A frequência deve ser um número inteiro maior que zero.");
        return;
    }

    plantas[indice] = {
        ...planta,
        nome: nome.trim(),
        especie: especie.trim(),
        frequencia: frequencia,
        luz: luz.trim(),
        observacoes: observacoes.trim()
    };

    salvar(CHAVES.plantas, plantas);

    listarPlantas();
    carregarOpcoesPlantas();
    listarTarefas();
    listarDiario();

    mostrarMensagem("Planta atualizada com sucesso!");
}


function excluirPlanta(id) {
    const confirmar = confirm(
        "Tem certeza de que deseja excluir esta planta? Os registros associados também serão excluídos."
    );

    if (!confirmar) return;

    salvar(
        CHAVES.plantas,
        ler(CHAVES.plantas).filter(planta => planta.id !== id)
    );

    salvar(
        CHAVES.tarefas,
        ler(CHAVES.tarefas).filter(tarefa => tarefa.plantaId !== id)
    );

    salvar(
        CHAVES.diario,
        ler(CHAVES.diario).filter(registro => registro.plantaId !== id)
    );

    listarPlantas();
    listarTarefas();
    listarDiario();

    mostrarMensagem("Planta e registros associados excluídos.");
}

function adicionarTarefa(event) {
    event.preventDefault();

    const plantaId = document.getElementById("plantaTarefa").value;
    const tipo = document.getElementById("tipoTarefa").value;
    const data = document.getElementById("dataTarefa").value;

    if (!plantaId || !tipo || !data) {
        mostrarMensagem("Preencha todos os campos.");
        return;
    }

    const tarefa = {
        id: gerarId(),
        plantaId,
        tipo,
        data,
        concluida: false
    };

    const tarefas = ler(CHAVES.tarefas);
    tarefas.push(tarefa);
    salvar(CHAVES.tarefas, tarefas);

    mostrarMensagem("Cuidado adicionado à agenda!");
    listarTarefas();

    event.target.reset();
}

function carregarOpcoesPlantas() {
    const select = document.getElementById("plantaTarefa");
    const selectDiario = document.getElementById("plantaDiario");

    const plantas = ler(CHAVES.plantas);

    const opcoes = plantas.map(planta =>
        `<option value="${planta.id}">${escapar(planta.nome)}</option>`
    ).join("");

    if (select) {
        select.innerHTML = '<option value="">Selecione uma planta</option>' + opcoes;
    }

    if (selectDiario) {
        selectDiario.innerHTML = '<option value="">Selecione uma planta</option>' + opcoes;
    }
}

function agendarRega(id) {
    const plantas = ler(CHAVES.plantas);
    const planta = plantas.find(item => item.id === id);

    if (!planta) return;

    const data = new Date();
    data.setDate(data.getDate() + planta.frequencia);

    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");

    const tarefas = ler(CHAVES.tarefas);

    tarefas.push({
        id: gerarId(),
        plantaId: id,
        tipo: "Regar",
        data: `${ano}-${mes}-${dia}`,
        concluida: false
    });

    salvar(CHAVES.tarefas, tarefas);

    mostrarMensagem("Próxima rega adicionada à agenda!");
}

function listarTarefas() {
    const area = document.getElementById("listaTarefas");
    if (!area) return;

    const tarefas = ler(CHAVES.tarefas);
    const plantas = ler(CHAVES.plantas);

    if (tarefas.length === 0) {
        area.innerHTML = '<p class="vazio">Nenhum cuidado agendado.</p>';
        return;
    }

    tarefas.sort((a, b) => a.data.localeCompare(b.data));

    area.innerHTML = tarefas.map(tarefa => {
        const planta = plantas.find(item => item.id === tarefa.plantaId);

        if (!planta) return "";

        return `
            <article class="item">
                <h3>${escapar(tarefa.tipo)} - ${escapar(planta.nome)}</h3>
                <p><strong>Data:</strong> ${escapar(tarefa.data)}</p>
                <p><strong>Status:</strong> ${tarefa.concluida ? "Concluído" : "Pendente"}</p>
                <div class="acoes">
                    ${!tarefa.concluida
                        ? `<button onclick="concluirTarefa('${tarefa.id}')">Concluir</button>`
                        : ""}
                    <button class="excluir" onclick="excluirTarefa('${tarefa.id}')">Excluir</button>
                </div>
            </article>
        `;
    }).join("");
}

function concluirTarefa(id) {
    const tarefas = ler(CHAVES.tarefas);

    const atualizadas = tarefas.map(tarefa =>
        tarefa.id === id ? { ...tarefa, concluida: true } : tarefa
    );

    salvar(CHAVES.tarefas, atualizadas);
    listarTarefas();
}

function excluirTarefa(id) {
    if (!confirm("Deseja excluir este cuidado?")) return;

    salvar(
        CHAVES.tarefas,
        ler(CHAVES.tarefas).filter(tarefa => tarefa.id !== id)
    );

    listarTarefas();
}

function adicionarDiario(event) {
    event.preventDefault();

    const plantaId = document.getElementById("plantaDiario").value;
    const tipo = document.getElementById("tipoDiario").value;
    const descricao = document.getElementById("descricaoDiario").value.trim();

    if (!plantaId || !tipo || !descricao) {
        mostrarMensagem("Preencha todos os campos.");
        return;
    }

    const registros = ler(CHAVES.diario);

    registros.push({
        id: gerarId(),
        plantaId,
        tipo,
        descricao,
        data: dataAtual()
    });

    salvar(CHAVES.diario, registros);

    mostrarMensagem("Registro adicionado ao diário!");
    listarDiario();

    event.target.reset();
}

function listarDiario() {
    const area = document.getElementById("listaDiario");
    if (!area) return;

    const registros = ler(CHAVES.diario);
    const plantas = ler(CHAVES.plantas);

    if (registros.length === 0) {
        area.innerHTML = '<p class="vazio">Seu diário ainda está vazio.</p>';
        return;
    }

    const ordenados = [...registros].sort((a, b) => b.data.localeCompare(a.data));

    area.innerHTML = ordenados.map(registro => {
        const planta = plantas.find(item => item.id === registro.plantaId);

        if (!planta) return "";

        return `
            <article class="item">
                <h3>${escapar(planta.nome)} - ${escapar(registro.tipo)}</h3>
                <p><strong>Data:</strong> ${escapar(registro.data)}</p>
                <p>${escapar(registro.descricao)}</p>
                <button class="excluir" onclick="excluirRegistro('${registro.id}')">Excluir registro</button>
            </article>
        `;
    }).join("");
}

function excluirRegistro(id) {
    if (!confirm("Deseja excluir este registro?")) return;

    salvar(
        CHAVES.diario,
        ler(CHAVES.diario).filter(registro => registro.id !== id)
    );

    listarDiario();
}

async function ativarNotificacoes() {
    if (!("Notification" in window)) {
        mostrarMensagem("Este navegador não oferece suporte a notificações.");
        return;
    }

    const permissao = await Notification.requestPermission();

    if (permissao !== "granted") {
        mostrarMensagem("A permissão para notificações não foi concedida.");
        return;
    }

    mostrarMensagem("Notificações ativadas! Você receberá avisos enquanto o aplicativo estiver aberto.");

    verificarTarefas();
}

function verificarTarefas() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;

    const hoje = dataAtual();
    const tarefas = ler(CHAVES.tarefas);
    const plantas = ler(CHAVES.plantas);

    tarefas.forEach(tarefa => {
        if (tarefa.data !== hoje || tarefa.concluida) return;

        const planta = plantas.find(item => item.id === tarefa.plantaId);
        if (!planta) return;

        const chaveAviso = "verdelar_aviso_" + tarefa.id;

        if (sessionStorage.getItem(chaveAviso)) return;

        new Notification("VerdeLar - Hora de cuidar!", {
            body: `${tarefa.tipo}: ${planta.nome}`,
            icon: "icon.svg"
        });

        sessionStorage.setItem(chaveAviso, "sim");
    });
}

function iniciarApp() {
    carregarOpcoesPlantas();
    listarPlantas();
    listarTarefas();
    listarDiario();

    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("./sw.js")
            .catch(erro => console.error("Erro no Service Worker:", erro));
    }

    verificarTarefas();
}

document.addEventListener("DOMContentLoaded", iniciarApp);