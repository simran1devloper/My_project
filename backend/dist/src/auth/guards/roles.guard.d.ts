import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { DatabaseService } from '../../database/database.service';
export declare class RolesGuard implements CanActivate {
    private reflector;
    private databaseService;
    constructor(reflector: Reflector, databaseService: DatabaseService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
export declare class PermissionsGuard implements CanActivate {
    private reflector;
    private databaseService;
    constructor(reflector: Reflector, databaseService: DatabaseService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
