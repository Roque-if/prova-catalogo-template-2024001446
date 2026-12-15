import { AppError } from '../utils/appError.js';

export class CategoriasService {
  constructor(categoriasRepository) {
    this.repo = categoriasRepository;
  }

  async criar({ nome }) {
    const nomeLimpo = typeof nome === 'string' ? nome.trim() : '';
    if (!nomeLimpo) throw new AppError('O nome da categoria é obrigatório', 400);
    return this.repo.criar({ nome: nomeLimpo });
  }

  async listar() {
    return this.repo.listar();
  }
}
