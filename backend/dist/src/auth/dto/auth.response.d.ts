export declare class User {
    id: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    phone?: string | null;
    avatar?: string | null;
    isEmailVerified: boolean;
    isActive: boolean;
    lastLogin?: Date | null;
    createdAt: Date;
    updatedAt: Date;
    roles: string[];
}
export declare class AuthPayload {
    accessToken: string;
    refreshToken: string;
    user: User;
}
