/**
 * Validator - contém apenas as regras de validação dos dados do usuário.
 * Não sabe nada sobre DOM, storage ou como os erros serão exibidos.
 */
export class UsuarioValidator {
    static REGRAS = {
        nomeMinLength: 3,
        idadeMin: 0,
        idadeMax: 120
    };

    /**
     * Valida os dados de um usuário.
     * @param {{nome: string, email: string, idade: number|string}} dados
     * @returns {{valido: boolean, erros: Object<string,string>}}
     */
    static validar(dados) {
        const erros = {};

        const nome = String(dados.nome ?? '').trim();
        const email = String(dados.email ?? '').trim();
        const idade = dados.idade;

        if (!nome) {
            erros.nome = 'O nome é obrigatório.';
        } else if (nome.length < UsuarioValidator.REGRAS.nomeMinLength) {
            erros.nome = `O nome deve ter ao menos ${UsuarioValidator.REGRAS.nomeMinLength} caracteres.`;
        }

        if (!email) {
            erros.email = 'O email é obrigatório.';
        } else if (!UsuarioValidator.emailValido(email)) {
            erros.email = 'Informe um email válido.';
        }

        if (idade === '' || idade === null || idade === undefined || Number.isNaN(Number(idade))) {
            erros.idade = 'A idade é obrigatória.';
        } else {
            const idadeNum = Number(idade);
            if (idadeNum < UsuarioValidator.REGRAS.idadeMin || idadeNum > UsuarioValidator.REGRAS.idadeMax) {
                erros.idade = `A idade deve estar entre ${UsuarioValidator.REGRAS.idadeMin} e ${UsuarioValidator.REGRAS.idadeMax}.`;
            }
        }

        return {
            valido: Object.keys(erros).length === 0,
            erros
        };
    }

    static emailValido(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}
