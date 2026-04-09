import jwt from "jsonwebtoken";
import { redisClient } from "../../index.js";
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ error: "Token not provided!" });
  const token = authHeader.split(" ")[1]; //indice 0 é o "Bearer"

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const tokenInCache = await redisClient.get(`user:${decoded.sub}:token`);
    // Se o token não estiver no cache, significa que ele expirou ou foi revogado
    if (!tokenInCache) {
      return res.status(401).json({ error: "Token expired or invalid" });
    }
    req.userId = decoded.sub;
    next();
  } catch (error) {
    throw new Error("Invalid token");
  }
};

export { authMiddleware };
