import { Router } from "express";
import { EstoqueController } from "../controllers/estoque.controller";
import { EstoqueService } from "../services/estoque.service";
import { EstoqueRepository } from "../repositories/estoque.repository";
import { validate } from "../middlewares/validate.middleware";
import { UpdateEstoqueDto } from "../dtos/estoque.dto";
import { authGuard } from "../middlewares/auth.middleware";

const router = Router();
const controller = new EstoqueController(new EstoqueService(new EstoqueRepository()));

router.use(authGuard());

router.get("/:perfumeId", controller.get);
router.put("/:perfumeId", validate(UpdateEstoqueDto), controller.set);

export default router;
