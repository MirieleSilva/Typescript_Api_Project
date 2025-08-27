import { EstoqueItem } from "../models/estoque.model";

export class EstoqueRepository {
  private data = new Map<string, EstoqueItem>();

  async get(perfumeId: string): Promise<EstoqueItem | null> {
    return this.data.get(perfumeId) ?? null;
  }

  async set(perfumeId: string, quantidade: number): Promise<EstoqueItem> {
    const item: EstoqueItem = {
      perfumeId,
      quantidade,
      atualizadoEm: new Date(),
    };
    this.data.set(perfumeId, item);
    return item;
  }
}
