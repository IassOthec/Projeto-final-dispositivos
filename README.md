# 🌿 VerdeLar — Cuidados com Plantas Domésticas

O **VerdeLar** é uma aplicação web desenvolvida como projeto final da disciplina de **Programação para Dispositivos Móveis 2**. Seu objetivo é ajudar pessoas a organizar e acompanhar os cuidados com suas plantas domésticas de maneira simples e prática.

Objetivo

Facilitar o gerenciamento de plantas domésticas, permitindo cadastrar plantas, organizar tarefas de cuidado, registrar observações e acompanhar o histórico de manutenção.

Público-alvo

Pessoas que possuem plantas em casa e desejam organizar seus cuidados, independentemente do nível de experiência com jardinagem.

Funcionalidades

- **Cadastro de plantas:** permite registrar nome, espécie, frequência de rega, iluminação, observações e foto.
- **Minhas plantas:** apresenta as plantas cadastradas.
- **Exclusão de plantas:** permite excluir cadastros com confirmação, removendo também os registros associados.
- **Agenda de cuidados:** permite organizar tarefas como regar, adubar, podar e verificar folhas.
- **Controle de tarefas:** permite marcar os cuidados como concluídos ou excluí-los.
- **Diário de cuidados:** possibilita registrar observações e atividades realizadas em cada planta.
- **Notificações:** avisa sobre cuidados programados para o dia, enquanto o aplicativo está aberto.
- **Câmera:** permite selecionar ou capturar fotos das plantas em dispositivos compatíveis.
- **Funcionamento offline:** utiliza cache para disponibilizar as páginas principais mesmo sem conexão com a internet.

Tecnologias utilizadas

- HTML5 — estrutura das páginas.
- CSS3 — estilização e responsividade.
- JavaScript — funcionalidades e interatividade.
- LocalStorage — armazenamento dos cadastros e registros no navegador.
- Web App Manifest — configuração da aplicação como PWA.
- Service Worker — gerenciamento do cache e funcionamento offline.
- Cache API — armazenamento dos arquivos necessários para acesso offline.
- Notifications API — exibição de notificações.
- File API — seleção e leitura de imagens.

Estrutura do projeto

```text
VerdeLar/
│
├── index.html
├── cadastro.html
├── plantas.html
├── agenda.html
├── diario.html
├── style.css
├── app.js
├── manifest.webmanifest
└── sw.js
```

Como executar

1. Abra o repositório do projeto no GitHub Codespaces.
2. Abra o terminal.
3. Execute o comando:

```bash
python3 -m http.server 8000
```

4. Acesse a aba **Ports**.
5. Localize a