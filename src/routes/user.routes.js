import express from "express";
import {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
} from "../controllers/user.controller.js";

import { validate } from "../middlewares/validate.middleware.js";
import { createUserDTO, updateUserDTO } from "../dtos/user.dto.js";


const router = express.Router();

router.get("/", getUsers);

router.post("/",
    validate(createUserDTO), //middleware chaining
    createUser,
);

router.patch("/:id", validate(updateUserDTO), updateUser);

router.delete("/:id", deleteUser);

export default router;

//this file defines the user routes
