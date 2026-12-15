import { AppError } from '../utils/appError.js';

export class ProdutosController {
  constructor(produtosService, categoriasService) {
    this.service = produtosService;
    this.categoriasService = categoriasService; // para montar o <select> de categorias
    for (const m of ['index', 'novo', 'criar']) this[m] = this[m].bind(this);
  }

  async index(req, res, next) {
    try {
      res.render('produtos/index', {
        titulo: 'Produtos',
        produtos: await this.service.listar(),
      });
    } catch (e) { next(e); }
  }

  async novo(req, res, next) {
    try {
      res.render('produtos/form', {
        titulo: 'Novo Produto',
        valores: {},
        erros: [],
        categorias: await this.categoriasService.listar(),
      });
    } catch (e) { next(e); }
  }

  async criar(req, res, next) {
    try {
      await this.service.criar(req.body);
      req.flash('sucesso', 'Produto criado com sucesso');
      res.redirect('/produtos'); // PRG
    } catch (e) {
      if (e instanceof AppError && e.status < 500) {
        try {
          return res.status(e.status).render('produtos/form', {
            titulo: 'Novo Produto',
            valores: req.body,
            erros: [e.message],
            categorias: await this.categoriasService.listar(),
          });
        } catch (e2) { return next(e2); }
      }
      next(e);
    }
  }
}
