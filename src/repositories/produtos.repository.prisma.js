import { prisma } from '../config/database.js';

export class ProdutosRepositoryPrisma {
  async listar() {
    return prisma.produto.findMany({
      include: { categoria: true }, // traz a categoria junto (JOIN) p/ mostrar o nome
      orderBy: { id: 'asc' },
    });
  }
  async criar(dados) {
    return prisma.produto.create({ data: dados, include: { categoria: true } });
  }
}
