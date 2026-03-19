import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const role = request.headers['x-role'];

    if (!role || (role !== 'admin' && role !== 'viewer')) {
      throw new UnauthorizedException('Invalid or missing x-role header. Must be admin or viewer.');
    }

    request.user = { role };
    return true;
  }
}
