/**
 * View - única camada que toca no DOM.
 * Não conhece regras de negócio: apenas exibe dados e emite eventos
 * (via callbacks) para quem estiver escutando (o Controller).
 */
export class UsuarioView {
    constructor() {
        this.form = document.getElementById('formUsuario');
        this.inputNome = document.getElementById('nome');
        this.inputEmail = document.getElementById('email');
        this.inputIdade = document.getElementById('idade');
        this.btnSalvar = document.getElementById('btnSalvar');
        this.btnCancelar = document.getElementById('btnCancelar');
        this.inputPesquisa = document.getElementById('pesquisa');
        this.tbody = document.getElementById('listaUsuarios');

        this.idEmEdicao = null;
    }

    // ---------- Vinculação de eventos (chamado pelo Controller) ----------

    onSalvar(callback) {
        this.form.addEventListener('submit', (evento) => {
            evento.preventDefault();
            callback(this.obterDadosFormulario(), this.idEmEdicao);
        });
    }

    onCancelar(callback) {
        this.btnCancelar.addEventListener('click', () => {
            this.limparFormulario();
            callback();
        });
    }

    onPesquisar(callback) {
        this.inputPesquisa.addEventListener('input', () => {
            callback(this.inputPesquisa.value);
        });
    }

    onEditar(callback) {
        this.tbody.addEventListener('click', (evento) => {
            const btn = evento.target.closest('[data-acao="editar"]');
            if (!btn) return;
            callback(btn.dataset.id);
        });
    }

    onRemover(callback) {
        this.tbody.addEventListener('click', (evento) => {
            const btn = evento.target.closest('[data-acao="remover"]');
            if (!btn) return;
            callback(btn.dataset.id);
        });
    }

    // ---------- Leitura / escrita do formulário ----------

    obterDadosFormulario() {
        return {
            nome: this.inputNome.value,
            email: this.inputEmail.value,
            idade: this.inputIdade.value
        };
    }

    preencherFormulario(usuario) {
        this.inputNome.value = usuario.nome;
        this.inputEmail.value = usuario.email;
        this.inputIdade.value = usuario.idade;
        this.idEmEdicao = usuario.id;
        this.btnSalvar.textContent = 'Atualizar';
        this.inputNome.focus();
    }

    limparFormulario() {
        this.form.reset();
        this.idEmEdicao = null;
        this.btnSalvar.textContent = 'Salvar';
        this.limparErros();
    }

    // ---------- Erros de validação ----------

    exibirErros(erros = {}) {
        this.limparErros();

        const mapaCampos = { nome: this.inputNome, email: this.inputEmail, idade: this.inputIdade };

        Object.entries(erros).forEach(([campo, mensagem]) => {
            const input = mapaCampos[campo];
            if (!input) {
                // erro geral (ex: "Usuário não encontrado")
                alert(mensagem);
                return;
            }
            input.classList.add('campo-invalido');

            const spanErro = document.createElement('span');
            spanErro.className = 'mensagem-erro';
            spanErro.textContent = mensagem;
            input.insertAdjacentElement('afterend', spanErro);
        });
    }

    limparErros() {
        this.form.querySelectorAll('.campo-invalido').forEach(el =>
            el.classList.remove('campo-invalido')
        );
        this.form.querySelectorAll('.mensagem-erro').forEach(el => el.remove());
    }

    // ---------- Renderização da tabela ----------

    /** @param {Array<import('../models/Usuario.js').Usuario>} usuarios */
    renderizarLista(usuarios) {
        this.tbody.innerHTML = '';

        if (usuarios.length === 0) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="4" class="vazio">Nenhum usuário encontrado.</td>`;
            this.tbody.appendChild(tr);
            return;
        }

        const linhas = usuarios.map(usuario => this.#criarLinha(usuario));
        this.tbody.append(...linhas);
    }

    #criarLinha(usuario) {
        const tr = document.createElement('tr');
        tr.dataset.id = usuario.id;

        tr.innerHTML = `
            <td>${this.#escapar(usuario.nome)}</td>
            <td>${this.#escapar(usuario.email)}</td>
            <td>${this.#escapar(String(usuario.idade))}</td>
            <td class="acoes">
                <button type="button" data-acao="editar" data-id="${usuario.id}" class="btn-editar">Editar</button>
                <button type="button" data-acao="remover" data-id="${usuario.id}" class="btn-remover">Remover</button>
            </td>
        `;
        return tr;
    }

    #escapar(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }
}
