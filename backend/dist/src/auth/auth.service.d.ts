import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { DatabaseService } from '../database/database.service';
import { RegisterInput, LoginInput } from './dto/auth.input';
import { AuthPayload } from './dto/auth.response';
export declare class AuthService {
    private databaseService;
    private jwtService;
    private configService;
    constructor(databaseService: DatabaseService, jwtService: JwtService, configService: ConfigService);
    register(registerInput: RegisterInput): Promise<AuthPayload>;
    login(loginInput: LoginInput): Promise<AuthPayload>;
    refreshToken(refreshToken: string): Promise<AuthPayload>;
    logout(userId: string): Promise<boolean>;
    private generateTokens;
}
