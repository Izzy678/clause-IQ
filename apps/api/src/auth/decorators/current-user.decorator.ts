import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";
import { User } from "../../users/user.entity";

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): User => {
    const request = context.switchToHttp().getRequest<Request>();
    return request.user as User;
  },
);
