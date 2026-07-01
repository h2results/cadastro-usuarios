/**
 * Modelo (Model) - representa a entidade Usuario.
 * Não conhece nada sobre validação, persistência ou tela.
 */
export class Usuario {
    constructor(id, nome, email, idade) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.idade = idade;
    }

    /**
     * Retorna uma representação simples (plain object) do usuário,
     * útil para salvar em storage/JSON.
     */
    toJSON() {
        return {
            id: this.id,
            nome: this.nome,
            email: this.email,
            idade: this.idade
        };
    }
}
