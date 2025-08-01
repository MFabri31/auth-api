// Middleware de autenticación (compatible con cualquier verbo HTTP)
import jwt from "jsonwebtoken";
import { config } from "../config.js";

export const authenticateToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) return res.status(401).json({ error: "Token no proporcionado" });

  jwt.verify(token, config.secret_key, (err, user) => {
    if (err)
      return res.status(403).json({ error: "Token inválido o expirado" });
    req.user = user; // Guarda los datos del usuario en la request
    next(); // Permite continuar a la ruta
  });
};
