import * as yup from "yup";

const passwordRegex =   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
const nameRegex = /^[A-Za-zÀ-ÿ]+(?: [A-Za-zÀ-ÿ]+)*$/
const schema = yup.object().shape({
    email:yup.string().email().required("Invalid cretendials"),
    password:yup.string().min(8).matches(passwordRegex,"Invalid credentials").required("Invalid credentials"),
    name:yup.string().max(50).matches(nameRegex,"Invalid credentiasl").required("Invalid credentials")
})

const loginSchema = yup.object().shape({
    email: yup.string().email().required("Invalid credentials"),
    password:yup.string().min(8).matches(passwordRegex,"Invalid credentials").required("Invalid credentials"),
});

export {schema,loginSchema };