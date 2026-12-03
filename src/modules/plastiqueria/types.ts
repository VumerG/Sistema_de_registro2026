import type { POLIMEROS } from "./config.js";

/**
 * Contenido de un producto / lote de plastiquería guardado en la
 * columna JSONB `content`.
 */
export type ProductoPlastico = {
  codigo: string;
  lote: string;
  nombre: string;
  polimero: (typeof POLIMEROS)[number];
  color: string;
  cantidad: number;
  /** Peso por pieza en gramos. */
  peso: number;
  controlCalidad: {
    inspeccionVisual: boolean;
    resistenciaImpacto: boolean;
    selladoHermetico: boolean;
  };
  fechaFabricacion: string;
};
