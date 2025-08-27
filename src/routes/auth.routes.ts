import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { AuthService } from "../services/auth.service";
import { UserRepository } from "../repositories/user.repository";
import { validate } from "../middlewares/validate.middleware";
import { LoginDto } from "../dtos/auth.dto";

const router = Router();
const controller = new AuthController(new AuthService(new UserRepository()));

router.post("/login", validate(LoginDto), controller.login);

export default router;
