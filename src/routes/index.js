import { Router } from 'express';

import { CategoriasRepositoryPrisma } from '../repositories/categorias.repository.prisma.js';
import { CategoriasService } from '../services/categorias.service.js';
import { CategoriasController } from '../controllers/categorias.controller.js';

import { ProdutosRepositoryPrisma } from '../repositories/produtos.repository.prisma.js';
import { ProdutosService } from '../services/produtos.service.js';
import { ProdutosController } from '../controllers/produtos.controller.js';

import { regrasCategoria, regrasProduto, verificar } from '../middlewares/validacao.middleware.js';

export function criarRotas() {
  // repositório -> service -> controller
  const categoriasRepo = new CategoriasRepositoryPrisma();
  const categoriasService = new CategoriasService(categoriasRepo);
  const categorias = new CategoriasController(categoriasService);

  const produtosRepo = new ProdutosRepositoryPrisma();
  const produtosService = new ProdutosService(produtosRepo, categoriasRepo);
  const produtos = new ProdutosController(produtosService, categoriasService);

  const router = Router();

  router.get('/', (req, res) => res.redirect('/produtos'));

  // Categorias
  router.get('/categorias', categorias.index);
  router.get('/categorias/nova', categorias.nova);
  router.post(
    '/categorias',
    regrasCategoria,
    verificar('categorias/form', () => ({ titulo: 'Nova Categoria' })),
    categorias.criar,
  );

  // Produtos
  router.get('/produtos', produtos.index);
  router.get('/produtos/novo', produtos.novo);
  router.post(
    '/produtos',
    regrasProduto,
    verificar('produtos/form', async () => ({
      titulo: 'Novo Produto',
      categorias: await categoriasService.listar(),
    })),
    produtos.criar,
  );

  return router;
}
