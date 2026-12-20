import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ForbiddenError } from '../common/errors';
import { isAdminEmail } from '../common/admin';

/** Use after JwtAuthGuard: only members whose email is in ADMIN_EMAILS get through. */
@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const user = context.switchToHttp().getRequest().user;
    if (!isAdminEmail(user?.email)) {
      throw new ForbiddenError('Only the site admin can see this');
    }
    return true;
  }
}
