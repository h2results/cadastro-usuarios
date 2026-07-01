import { UsuarioFactory } from '../factories/UsuarioFactory.js';

/**
 * Repository - única camada que sabe COMO os dados são persistidos.
 * Hoje usa localStorage, mas poderia ser troncado por uma API (fetch)
 * sem que Service/Controller precisem mudar (mesma interface pública).
 */
export class UsuarioRepository {
    #storageKey;

    constructor(storageKey = 'usuarios') {
        this.#storageKey = storageKey;
    }

    /** @returns {Array<import('../models/Usuario.js').Usuario>} */
    listar() {
        const bruto = localStorage.getItem(this.#storageKey);
        if (!bruto) return [];

        try {
            const array = JSON.parse(bruto);
            return array.map(UsuarioFactory.fromJSON);
        } catch (erro) {
            console.error('Erro ao ler usuários do storage:', erro);
            return [];
        }
    }

    /** @param {import('../models/Usuario.js').Usuario} usuario */
    salvar(usuario) {
        const usuarios = this.listar();
        usuarios.push(usuario);
        this.#persistir(usuarios);
        return usuario;
    }

    /** @param {import('../models/Usuario.js').Usuario} usuarioAtualizado */
    atualizar(usuarioAtualizado) {
        const usuarios = this.listar().map(u =>
            u.id === usuarioAtualizado.id ? usuarioAtualizado : u
        );
        this.#persistir(usuarios);
        return usuarioAtualizado;
    }

    /** @param {string} id */
    remover(id) {
        const usuarios = this.listar().filter(u => u.id !== id);
        this.#persistir(usuarios);
    }

    /** @param {string} id */
    buscarPorId(id) {
        return this.listar().find(u => u.id === id) ?? null;
    }

    /** @param {string} email */
    existeEmail(email, ignorarId = null) {
        return this.listar().some(
            u => u.email === email.toLowerCase() && u.id !== ignorarId
        );
    }

    #persistir(usuarios) {
        const plano = usuarios.map(u => u.toJSON());
        localStorage.setItem(this.#storageKey, JSON.stringify(plano));
    }
}
