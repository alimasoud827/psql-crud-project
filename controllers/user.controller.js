import {
    createUserService,
    getAllUsersService,
    getUserByIdService,
    updateUserService,
    deleteUserService,
} from "../models/user.model.js";
// Standard response func
export const handleResponse = (res, status, message, data = null ) => {
    res.status(status).json({
        message,
        data,
    });
};

export const createUser = async (req, res, next) => {
    try {
        const { username, email } = req.body;
        const newUser = await createUserService(username, email);
        handleResponse(res, 201, "User created successfully", newUser);
    } catch (error) {
        next(error);
    }   
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, 200, "Users retrieved successfully", users);
    } catch (error) {
        next(error);
    }
};  

export const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await getUserByIdService(id);
        if (!user) {
            return handleResponse(res, 404, "User not found");
        }
        handleResponse(res, 200, "User retrieved successfully", user);
    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userData = req.body;
        const updatedUser = await updateUserService(id, userData);
        if (!updatedUser) {
            return handleResponse(res, 404, "User not found");
        }   
        handleResponse(res, 200, "User updated successfully", updatedUser);
    } catch (error) {   
        next(error);
    }
};

export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedUser = await deleteUserService(id);
        if (!deletedUser) {
            return handleResponse(res, 404, "User not found");
        }
        handleResponse(res, 200, "User deleted successfully", deletedUser);
    }
    catch (error) {
        next(error);
    }
};