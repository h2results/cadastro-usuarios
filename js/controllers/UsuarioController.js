/**
 * Controller - a "cola" entre View e Service.
 * Recebe eventos da View, chama o Service, e manda a View se atualizar.
 * Não conhece detalhes de persistência nem de validação.
 */
export class UsuarioController {
    #service;
    #view;

    constructor(service, view) {
        this.#service = service;
        this.#view = view;

        this.#registrarEventos();
        this.#atualizarLista();
    }

    #registrarEventos() {
        this.#view.onSalvar((dados, idEmEdicao) => this.#salvar(dados, idEmEdicao));
        this.#view.onCancelar(() => this.#view.limparFormulario());
        this.#view.onPesquisar((termo) => this.#pesquisar(termo));
        this.#view.onEditar((id) => this.#editar(id));
        this.#view.onRemover((id) => this.#remover(id));
    }

    #salvar(dados, idEmEdicao) {
        const resultado = idEmEdicao
            ? this.#service.atualizar(idEmEdicao, dados)
            : this.#service.cadastrar(dados);

        if (!resultado.sucesso) {
            this.#view.exibirErros(resultado.erros);
            return;
        }

        this.#view.limparFormulario();
        this.#atualizarLista();
    }

    #editar(id) {
        const usuario = this.#service.buscarPorId(id);
        if (!usuario) return;
        this.#view.preencherFormulario(usuario);
    }

    #remover(id) {
        const confirmou = confirm('Tem certeza que deseja remover este usuário?');
        if (!confirmou) return;

        this.#service.remover(id);
        this.#atualizarLista();
    }

    #pesquisar(termo) {
        const usuarios = this.#service.buscarPorNome(termo);
        this.#view.renderizarLista(usuarios);
    }

    #atualizarLista() {
        const termoAtual = this.#view.inputPesquisa.value;
        const usuarios = termoAtual
            ? this.#service.buscarPorNome(termoAtual)
            : this.#service.listarTodos();
        this.#view.renderizarLista(usuarios);
    }
}
