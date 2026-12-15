import { AppError } from '../utils/appError.js';

export class CategoriasController {
  constructor(categoriasService) {
    this.service = categoriasService;
    for (const m of ['index', 'nova', 'criar']) this[m] = this[m].bind(this);
  }

  async index(req, res, next) {
    try {
      res.render('categorias/index', {
        titulo: 'Categorias',
        categorias: await this.service.listar(),
      });
    } catch (e) { next(e); }
  }

  nova(req, res) {
    res.render('categorias/form', { titulo: 'Nova Categoria', valores: {}, erros: [] });
  }

  async criar(req, res, next) {
    try {
      await this.service.criar(req.body);
      req.flash('sucesso', 'Categoria criada com sucesso');
      res.redirect('/categorias'); // PRG
    } catch (e) {
      if (e instanceof AppError && e.status < 500) {
        return res.status(e.status).render('categorias/form', {
          titulo: 'Nova Categoria', valores: req.body, erros: [e.message],
        });
      }
      next(e);
    }
  }
}
