import { Router } from "express";
import { AUTOR_PLASTIQUERIA, MODULO_PLASTIQUERIA } from "./config.js";
import { PlastiqueriaService } from "./service.js";
import type { ProductoPlastico } from "./types.js";

export const plastiqueriaRouter = Router();
const service = new PlastiqueriaService();

// GET /api/plastiqueria — Lista productos (filtro opcional ?polimero=PET)
plastiqueriaRouter.get("/", async (req, res, next) => {
  try {
    const polimero =
      typeof req.query.polimero === "string" ? req.query.polimero.trim() : "";
    const datos = polimero
      ? await service.buscarPorPolimero(polimero)
      : await service.listar();
    res.json({
      ok: true,
      modulo: MODULO_PLASTIQUERIA,
      autor: AUTOR_PLASTIQUERIA,
      total: datos.length,
      datos,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/plastiqueria/:id
plastiqueriaRouter.get("/:id", async (req, res, next) => {
  try {
    const dato = await service.obtener(req.params.id);
    if (!dato) {
      res.status(404).json({ ok: false, error: "Producto no encontrado en 'plastiqueria'." });
      return;
    }
    res.json({ ok: true, dato });
  } catch (error) {
    next(error);
  }
});

// POST /api/plastiqueria — Valida reglas de negocio y crea el producto
plastiqueriaRouter.post("/", async (req, res, next) => {
  try {
    const nuevo = await service.registrar(req.body as ProductoPlastico);
    res.status(201).json({ ok: true, mensaje: "Producto creado exitosamente", dato: nuevo });
  } catch (error) {
    if (error instanceof Error && !(error as { status?: number }).status) {
      res.status(400).json({ ok: false, error: error.message });
      return;
    }
    next(error);
  }
});

// PATCH /api/plastiqueria/:id — Actualización parcial con merge profundo
plastiqueriaRouter.patch("/:id", async (req, res, next) => {
  try {
    const dato = await service.actualizar(req.params.id, req.body);
    if (!dato) {
      res.status(404).json({ ok: false, error: "Producto no encontrado para actualizar." });
      return;
    }
    res.json({ ok: true, mensaje: "Producto actualizado", dato });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/plastiqueria/:id
plastiqueriaRouter.delete("/:id", async (req, res, next) => {
  try {
    const eliminado = await service.eliminar(req.params.id);
    if (!eliminado) {
      res.status(404).json({ ok: false, error: "Producto no encontrado para eliminar." });
      return;
    }
    res.json({ ok: true, mensaje: "Producto eliminado exitosamente" });
  } catch (error) {
    next(error);
  }
});
