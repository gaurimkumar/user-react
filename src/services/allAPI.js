import { BASEURL} from "../services/BaseURL";
import axiosconfig from "../services/axiosConfig";

export const getAllUsers = async () => {
    return await axiosconfig("get",`${BASEURL}`,"" );
};

export const addUser = async(reqBody) => {
    return await axiosconfig("post",`${BASEURL}`,reqBody) 
};

export const updateUser = async(id,reqBody) => {
    return await axiosconfig("put",`${BASEURL}/${id}`,reqBody) 
};

export const deleteUser = async(id) => {
    return await axiosconfig("delete",`${BASEURL}/${id}`,"") 
};


