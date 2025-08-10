"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const bcrypt = require("bcryptjs");
const database_service_1 = require("../database/database.service");
let AuthService = class AuthService {
    databaseService;
    jwtService;
    configService;
    constructor(databaseService, jwtService, configService) {
        this.databaseService = databaseService;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async register(registerInput) {
        const { email, username, password, firstName, lastName, phone } = registerInput;
        const existingUser = await this.databaseService.user.findFirst({
            where: {
                OR: [{ email }, { username }],
            },
        });
        if (existingUser) {
            throw new common_1.ConflictException('User with this email or username already exists');
        }
        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await this.databaseService.user.create({
            data: {
                email,
                username,
                password: hashedPassword,
                firstName,
                lastName,
                phone,
            },
            include: {
                roles: {
                    include: {
                        role: true,
                    },
                },
            },
        });
        const customerRole = await this.databaseService.role.findUnique({
            where: { name: 'CUSTOMER' },
        });
        if (customerRole) {
            await this.databaseService.userRole.create({
                data: {
                    userId: user.id,
                    roleId: customerRole.id,
                },
            });
        }
        const tokens = await this.generateTokens(user);
        await this.databaseService.user.update({
            where: { id: user.id },
            data: { refreshToken: tokens.refreshToken },
        });
        return {
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone ?? undefined,
                avatar: user.avatar ?? undefined,
                isEmailVerified: user.isEmailVerified,
                isActive: user.isActive,
                lastLogin: user.lastLogin ?? undefined,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
                roles: customerRole ? ['CUSTOMER'] : [],
            },
        };
    }
    async login(loginInput) {
        const { emailOrUsername, password } = loginInput;
        const user = await this.databaseService.user.findFirst({
            where: {
                OR: [{ email: emailOrUsername }, { username: emailOrUsername }],
            },
            include: {
                roles: {
                    include: {
                        role: true,
                    },
                },
            },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Account is deactivated');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const tokens = await this.generateTokens(user);
        await this.databaseService.user.update({
            where: { id: user.id },
            data: {
                refreshToken: tokens.refreshToken,
                lastLogin: new Date(),
            },
        });
        return {
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone ?? undefined,
                avatar: user.avatar ?? undefined,
                isEmailVerified: user.isEmailVerified,
                isActive: user.isActive,
                lastLogin: new Date(),
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
                roles: user.roles.map(userRole => userRole.role.name),
            },
        };
    }
    async refreshToken(refreshToken) {
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: this.configService.get('JWT_REFRESH_SECRET'),
            });
            const user = await this.databaseService.user.findUnique({
                where: { id: payload.sub },
                include: {
                    roles: {
                        include: {
                            role: true,
                        },
                    },
                },
            });
            if (!user || user.refreshToken !== refreshToken || !user.isActive) {
                throw new common_1.UnauthorizedException('Invalid refresh token');
            }
            const tokens = await this.generateTokens(user);
            await this.databaseService.user.update({
                where: { id: user.id },
                data: { refreshToken: tokens.refreshToken },
            });
            return {
                accessToken: tokens.accessToken,
                refreshToken: tokens.refreshToken,
                user: {
                    id: user.id,
                    email: user.email,
                    username: user.username,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    phone: user.phone ?? undefined,
                    avatar: user.avatar ?? undefined,
                    isEmailVerified: user.isEmailVerified,
                    isActive: user.isActive,
                    lastLogin: user.lastLogin ?? undefined,
                    createdAt: user.createdAt,
                    updatedAt: user.updatedAt,
                    roles: user.roles.map(userRole => userRole.role.name),
                },
            };
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async logout(userId) {
        await this.databaseService.user.update({
            where: { id: userId },
            data: { refreshToken: null },
        });
        return true;
    }
    async generateTokens(user) {
        const payload = {
            sub: user.id,
            email: user.email,
            username: user.username,
            roles: user.roles?.map(userRole => userRole.role.name) || [],
        };
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.get('JWT_SECRET'),
                expiresIn: this.configService.get('JWT_EXPIRES_IN'),
            }),
            this.jwtService.signAsync(payload, {
                secret: this.configService.get('JWT_REFRESH_SECRET'),
                expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN'),
            }),
        ]);
        return { accessToken, refreshToken };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map