import { AuthService } from './auth.service';
import { RegisterInput, LoginInput, RefreshTokenInput } from './dto/auth.input';
import { AuthPayload } from './dto/auth.response';
export declare class AuthResolver {
    private authService;
    constructor(authService: AuthService);
    register(registerInput: RegisterInput): Promise<AuthPayload>;
    login(loginInput: LoginInput): Promise<AuthPayload>;
    refreshToken(refreshTokenInput: RefreshTokenInput): Promise<AuthPayload>;
    logout(context: any): Promise<boolean>;
}
