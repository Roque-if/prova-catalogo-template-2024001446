import { body, validationResult } from 'express-validator';

export const regrasCategoria = [
  body('nome').trim().notEmpty().withMessage('O nome é obrigatório'),
];

export const regrasProduto = [
  body('nome').trim().notEmpty().withMessage('O nome é obrigatório'),
  body('preco')
    .customSanitizer((v) => String(v ?? '').replace(',', '.'))
    .isFloat({ gt: 0 }).withMessage('O preço deve ser um número maior que zero'),
  body('categoriaId').isInt({ min: 1 }).withMessage('Selecione uma categoria'),
];

// Se houver erros, REEXIBE o formulário (422) em vez de seguir para o controller.
// `montarDadosDaView(req)` devolve os dados extras da view (titulo, categorias...).
export function verificar(view, montarDadosDaView) {
  return async (req, res, next) => {
    try {
      const resultado = validationResult(req);
      if (resultado.isEmpty()) return next();
      const extras = montarDadosDaView ? await montarDadosDaView(req) : {};
      return res.status(422).render(view, {
        valores: req.body,
        erros: resultado.array().map((e) => e.msg),
        ...extras,
      });
    } catch (e) {
      next(e);
    }
  };
}
