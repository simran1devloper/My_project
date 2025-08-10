export declare class RegisterInput {
    email: string;
    username: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
}
export declare class LoginInput {
    emailOrUsername: string;
    password: string;
}
export declare class RefreshTokenInput {
    refreshToken: string;
}
