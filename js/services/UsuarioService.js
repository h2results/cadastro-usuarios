import { UsuarioFactory } from '../factories/UsuarioFactory.js';
import { UsuarioValidator } from '../validators/UsuarioValidator.js';

/**
 * Service - orquestra a regra de negócio: valida, usa a Factory
 * para criar/atualizar entidades e delega a persistência ao Repository.
 * É a camada que o Controller deve chamar - nunca o Repository direto.
 */
export class UsuarioService {
    #repository;

    constructor(repository) {
        this.#repository = repository;
    }

    listarTodos() {
        return this.#repository.listar();
    }

    buscarPorNome(termo) {
        const termoNormalizado = termo.trim().toLowerCase();
        if (!termoNormalizado) return this.listarTodos();

        return this.listarTodos().filter(u =>
            u.nome.toLowerCase().includes(termoNormalizado)
        );
    }

    /**
     * @param {{nome: string, email: string, idade: number|string}} dados
     * @returns {{sucesso: boolean, usuario?: object, erros?: object}}
     */
    cadastrar(dados) {
        const { valido, erros } = UsuarioValidator.validar(dados);
        if (!valido) {
            return { sucesso: false, erros };
        }

        const emailNormalizado = String(dados.email).trim().toLowerCase();
        if (this.#repository.existeEmail(emailNormalizado)) {
            return { sucesso: false, erros: { email: 'Este email já está cadastrado.' } };
        }

        const usuario = UsuarioFactory.criar(dados);
        this.#repository.salvar(usuario);
        return { sucesso: true, usuario };
    }

    /**
     * @param {string} id
     * @param {{nome: string, email: string, idade: number|string}} dados
     */
    atualizar(id, dados) {
        const { valido, erros } = UsuarioValidator.validar(dados);
        if (!valido) {
            return { sucesso: false, erros };
        }

        const usuarioExistente = this.#repository.buscarPorId(id);
        if (!usuarioExistente) {
            return { sucesso: false, erros: { geral: 'Usuário não encontrado.' } };
        }

        const emailNormalizado = String(dados.email).trim().toLowerCase();
        if (this.#repository.existeEmail(emailNormalizado, id)) {
            return { sucesso: false, erros: { email: 'Este email já está em uso por outro usuário.' } };
        }

        const usuarioAtualizado = UsuarioFactory.atualizar(usuarioExistente, dados);
        this.#repository.atualizar(usuarioAtualizado);
        return { sucesso: true, usuario: usuarioAtualizado };
    }

    remover(id) {
        const usuario = this.#repository.buscarPorId(id);
        if (!usuario) {
            return { sucesso: false, erros: { geral: 'Usuário não encontrado.' } };
        }
        this.#repository.remover(id);
        return { sucesso: true };
    }

    buscarPorId(id) {
        return this.#repository.buscarPorId(id);
    }
}
