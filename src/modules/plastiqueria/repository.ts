import { ModuleRepository } from "../../core/module-repository.js";
import { AUTOR_PLASTIQUERIA, MODULO_PLASTIQUERIA } from "./config.js";
import type { ProductoPlastico } from "./types.js";

/**
 * Repositorio del módulo `plastiqueria`: fija módulo y autor en un solo lugar.
 */
export class PlastiqueriaRepository extends ModuleRepository<ProductoPlastico> {
  constructor(autor: string = AUTOR_PLASTIQUERIA) {
    super({
      modulo: MODULO_PLASTIQUERIA,
      autor,
    });
  }
}
