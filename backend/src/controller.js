import * as userService from "./service";

const register = async (req,res) => {
    const {email,password,name} = req.body
    const data = {
        name:name,
        email:email,
        password:password
    }
    const response = await userService.register(data)
    return res.status(201).json(response)
}