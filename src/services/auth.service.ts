import { UserRepository } from "../repositories/user.repository";
import { signToken } from "../utils/jwt.util";

export class AuthService {
  constructor(private users: UserRepository) {}

  async login(email: string, password: string) {
    const user = this.users.findByEmail(email);
    if (!user || user.password !== password) {
      const err = new Error("Credenciais inválidas");
      (err as any).status = 401;
      throw err;
    }
    const token = signToken({ sub: user.id, email: user.email, role: user.role });
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
  }
}
