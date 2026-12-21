import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ForbiddenError } from '../common/errors';

/** Use after JwtAuthGuard: only admins get through (owners in ADMIN_EMAILS and members given the admin role). */
@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const user = context.switchToHttp().getRequest().user;
    if (!user?.isAdmin) {
      throw new ForbiddenError('Only the site admin can see this');
    }
    return true;
  }
}
