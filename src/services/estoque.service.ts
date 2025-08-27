import { EstoqueRepository } from "../repositories/estoque.repository";

export class EstoqueService {
  constructor(private repo: EstoqueRepository) {}

  get(perfumeId: string) {
    return this.repo.get(perfumeId);
  }
  set(perfumeId: string, quantidade: number) {
    return this.repo.set(perfumeId, quantidade);
  }
}
