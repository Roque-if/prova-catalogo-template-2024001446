import { AppError } from '../utils/appError.js';

export class ProdutosService {
  constructor(produtosRepository, categoriasRepository) {
    this.repo = produtosRepository;
    this.categoriasRepo = categoriasRepository; // para checar se a categoria existe
  }

  async criar({ nome, preco, categoriaId }) {
    const nomeLimpo = typeof nome === 'string' ? nome.trim() : '';
    if (!nomeLimpo) throw new AppError('O nome do produto é obrigatório', 400);

    // preço chega do formulário como texto ("9.90" ou "9,90") -> número
    const precoNum = Number(String(preco ?? '').replace(',', '.'));
    if (!Number.isFinite(precoNum) || precoNum <= 0)
      throw new AppError('O preço deve ser um número maior que zero', 400);

    const idCategoria = Number(categoriaId);
    if (!Number.isInteger(idCategoria) || idCategoria < 1)
      throw new AppError('Selecione uma categoria', 400);

    // regra do relacionamento 1-N: a categoria precisa existir
    const categoria = await this.categoriasRepo.buscarPorId(idCategoria);
    if (!categoria) throw new AppError('A categoria informada não existe', 422);

    return this.repo.criar({ nome: nomeLimpo, preco: precoNum, categoriaId: idCategoria });
  }

  async listar() {
    return this.repo.listar();
  }
}
