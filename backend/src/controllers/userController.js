import * as userService from "../services/userService.js";

const register = async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    // Validações adicionais poderiam ser feitas aqui
    const data = {
      name: name,
      email: email,
      password: password,
    };
    
    // Chama o serviço de registro
    const response = await userService.register(data);
    
    // Removendo a senha da resposta antes de enviá-la
    const { password: _, ...responseSafe } = response;
    
    // Retorna a resposta com status 201 (Created)
    return res.status(201).json(responseSafe);
  } catch (error) {
    // Captura qualquer erro durante o processo e retorna o erro ao cliente
    console.error("Error during register:", error);
    return res.status(500).json({ error: error.message || "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Prepara os dados para o login
    const data = {
      email: email,
      password: password,
    };
    
    // Chama o serviço de login
    const response = await userService.login(data);
    
    // Retorna a resposta com status 200 (OK)
    return res.status(200).json(response);
  } catch (error) {
    // Captura qualquer erro durante o processo de login
    console.error("Error during login:", error);
    return res.status(500).json({ error: error.message || "Internal Server Error" });
  }
};

const logout = async (req, res) => {
  try {
    const id = req.userId;
    const response = await userService.logout(id);
    return res.status(200).json(response);
  } catch (error) {
    console.error("Error during logout:", error);
    return res.status(500).json({ error: error.message || "Internal Server Error" });
  }
};

export { login, register, logout };