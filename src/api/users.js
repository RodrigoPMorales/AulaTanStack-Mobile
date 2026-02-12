import axios from "axios";

export const fetchUsers = async ()=>{
    const response = await axios.get("https://698ddae8b79d1c928ed6c604.mockapi.io/users")
    return response.data; //Retorna os dados (array de usuários)
}