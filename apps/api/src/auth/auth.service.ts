import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import * as bcrypt from "bcrypt";
import { Repository } from "typeorm";
import { User } from "../users/user.entity";
import { RegisterDto } from "./dto/auth.dto";

const SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async register(dto: RegisterDto): Promise<User> {
    const email = dto.email.toLowerCase().trim();
    const existing = await this.usersRepository.findOne({ where: { email } });
    const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

    if (existing) {
      // Upgrade legacy Google-only accounts to email/password
      if (!existing.passwordHash) {
        existing.passwordHash = passwordHash;
        existing.name = dto.name.trim();
        return this.usersRepository.save(existing);
      }

      throw new ConflictException("An account with this email already exists");
    }

    const user = this.usersRepository.create({
      email,
      name: dto.name.trim(),
      passwordHash,
    });

    return this.usersRepository.save(user);
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersRepository.findOne({
      where: { email: email.toLowerCase().trim() },
    });
    if (!user?.passwordHash) return null;

    const valid = await bcrypt.compare(password, user.passwordHash);
    return valid ? user : null;
  }

  async getAuthContext(userId: string) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    return { user: this.toUserResponse(user) };
  }

  toUserResponse(user: User) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
    };
  }
}
