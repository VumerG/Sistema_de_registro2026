import type { DeepPartial, StoredRecord } from "../../core/types.js";
import { POLIMEROS } from "./config.js";
import { PlastiqueriaRepository } from "./repository.js";
import type { ProductoPlastico } from "./types.js";

/**
 * Capa de negocio: aquí viven las reglas de plastiquería, no en la base de datos.
 */
export class PlastiqueriaService {
  constructor(
    private readonly repository: PlastiqueriaRepository = new PlastiqueriaRepository(),
  ) {}

  async registrar(data: ProductoPlastico): Promise<StoredRecord<ProductoPlastico>> {
    if (!data.codigo?.trim() || !data.lote?.trim() || !data.nombre?.trim()) {
      throw new Error("Código, lote y nombre del producto son obligatorios.");
    }

    if (!POLIMEROS.includes(data.polimero)) {
      throw new Error(`Polímero inválido. Usa uno de: ${POLIMEROS.join(", ")}.`);
    }

    if (!Number.isFinite(data.cantidad) || data.cantidad <= 0) {
      throw new Error("La cantidad producida debe ser mayor a 0.");
    }

    if (!Number.isFinite(data.peso) || data.peso <= 0) {
      throw new Error("El peso por pieza debe ser mayor a 0.");
    }

    const existentes = await this.repository.findByField("lote", data.lote);
    if (existentes.some((r) => r.content.codigo === data.codigo)) {
      throw new Error(
        `Ya existe el código "${data.codigo}" en el lote "${data.lote}".`,
      );
    }

    return this.repository.create(data);
  }

  listar(): Promise<StoredRecord<ProductoPlastico>[]> {
    return this.repository.findAll();
  }

  obtener(id: string): Promise<StoredRecord<ProductoPlastico> | null> {
    return this.repository.findById(id);
  }

  buscarPorPolimero(polimero: string): Promise<StoredRecord<ProductoPlastico>[]> {
    return this.repository.findByField("polimero", polimero);
  }

  actualizar(
    id: string,
    cambios: DeepPartial<ProductoPlastico>,
  ): Promise<StoredRecord<ProductoPlastico> | null> {
    return this.repository.update(id, cambios);
  }

  eliminar(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }
}
