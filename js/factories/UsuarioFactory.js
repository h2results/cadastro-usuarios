import { Usuario } from '../models/Usuario.js';

/**
 * Factory - responsável por CRIAR instâncias de Usuario
 * a partir de diferentes origens de dados (formulário, storage, etc.).
 * Centraliza a lógica de geração de ID e normalização dos dados.
 */
export class UsuarioFactory {
    /**
     * Cria um novo Usuario (ainda sem persistir), gerando um ID único.
     * @param {{nome: string, email: string, idade: number|string}} dados
     * @returns {Usuario}
     */
    static criar(dados) {
        const id = UsuarioFactory.gerarId();
        return new Usuario(
            id,
            UsuarioFactory.normalizarTexto(dados.nome),
            UsuarioFactory.normalizarTexto(dados.email).toLowerCase(),
            Number(dados.idade)
        );
    }

    /**
     * Recria um Usuario a partir de um objeto plano (ex: vindo do localStorage).
     * @param {{id: string, nome: string, email: string, idade: number}} obj
     * @returns {Usuario}
     */
    static fromJSON(obj) {
        return new Usuario(obj.id, obj.nome, obj.email, Number(obj.idade));
    }

    /**
     * Cria uma cópia de um Usuario existente, aplicando novos dados por cima.
     * Usado na edição, mantendo o mesmo ID.
     * @param {Usuario} usuarioExistente
     * @param {{nome: string, email: string, idade: number|string}} novosDados
     * @returns {Usuario}
     */
    static atualizar(usuarioExistente, novosDados) {
        return new Usuario(
            usuarioExistente.id,
            UsuarioFactory.normalizarTexto(novosDados.nome),
            UsuarioFactory.normalizarTexto(novosDados.email).toLowerCase(),
            Number(novosDados.idade)
        );
    }

    static normalizarTexto(texto) {
        return String(texto ?? '').trim();
    }

    static gerarId() {
        if (typeof crypto !== 'undefined' && crypto.randomUUID) {
            return crypto.randomUUID();
        }
        return `usr_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    }
}
