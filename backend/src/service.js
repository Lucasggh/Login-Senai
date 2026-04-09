import { findByEmail,create } from "./model";

const register = async (data) =>{
    const result = await create(data)
    return result
}

const login = async (data) =>{
    const result = await findByEmail(data)
    return result
}

export {login,register};