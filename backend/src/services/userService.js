import { findByEmail, create } from "../models/userModel.js";
import { schema, loginSchema } from "../validations/validation.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { redisClient } from "../../index.js";

const register = async (data) => {
  try {
    await schema.validate(data);
    const password = await bcrypt.hash(data.password, 10);
    const result = await create({ ...data, password: password });
    return result;
  } catch (error) {
    throw error;
  }
};

const login = async (data) => {
  // email and password
  try {
    await loginSchema.validate(data);
    const result = await findByEmail(data); // id,name,password(encripted),email
    const validatePassword = await bcrypt.compare(
      data.password,
      result.password,
    );
    if (!validatePassword) {
      throw new Error("invalid credentials");
    }
    const jwtPayload = {
      email: result.email,
      name: result.name,
      sub: result.id,
    };
    const token = jwt.sign(jwtPayload, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });
    await redisClient.setEx(`user:${result.id}:token`,3600,token)
    return {
      token: token,
      user: {
        email: result.email,
        name: result.name,
        id: result.id,
      },
    };
  } catch (error) {
    throw error;
  }
};

const logout = async (id) =>{
    try{

    if(!id){throw new Error("Invalid credentials")}
    const result = await redisClient.del(`user:${id}:token`)
    if (result === 0) {
      throw new Error("Token not found or already removed.");
    }  
    return { message: "User logged out successfully" };
    }
    catch(error){
        console.error("Error during logout:", error.message);
        throw new Error(`Error during logout: ${error.message}`);
    }
}

export { login, register,logout };
