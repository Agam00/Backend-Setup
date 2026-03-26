import { Router } from "express";
import RegisterDto from "./dto/register.dto";
import * as controller from "./auth.controller.js";
import validate from "../../common/middleware/validate.middleware.js";

const router = Router();

Router.post("/register", validate(RegisterDto), controller.register);

export default Router;
