import { UsuarioRepository } from './repositories/UsuarioRepository.js';
import { UsuarioService } from './services/UsuarioService.js';
import { UsuarioView } from './views/UsuarioView.js';
import { UsuarioController } from './controllers/UsuarioController.js';

/**
 * Ponto de entrada da aplicação.
 * Faz a "injeção de dependências" manual: cria cada camada
 * e as conecta na ordem correta.
 */
document.addEventListener('DOMContentLoaded', () => {
    const repository = new UsuarioRepository('usuarios');
    const service = new UsuarioService(repository);
    const view = new UsuarioView();

    new UsuarioController(service, view);
});
