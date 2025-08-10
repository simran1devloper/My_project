"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seeding...');
    const adminRole = await prisma.role.upsert({
        where: { name: 'ADMIN' },
        update: {},
        create: {
            name: 'ADMIN',
            description: 'System administrator with full access',
        },
    });
    const sellerRole = await prisma.role.upsert({
        where: { name: 'SELLER' },
        update: {},
        create: {
            name: 'SELLER',
            description: 'Seller who can manage their own products and orders',
        },
    });
    const customerRole = await prisma.role.upsert({
        where: { name: 'CUSTOMER' },
        update: {},
        create: {
            name: 'CUSTOMER',
            description: 'Regular customer who can browse and purchase products',
        },
    });
    console.log('✅ Roles created');
    const permissions = [
        { name: 'CREATE_USER', description: 'Create new users', resource: 'USER', action: 'CREATE' },
        { name: 'READ_USER', description: 'View user information', resource: 'USER', action: 'READ' },
        { name: 'UPDATE_USER', description: 'Update user information', resource: 'USER', action: 'UPDATE' },
        { name: 'DELETE_USER', description: 'Delete users', resource: 'USER', action: 'DELETE' },
        { name: 'CREATE_PRODUCT', description: 'Create new products', resource: 'PRODUCT', action: 'CREATE' },
        { name: 'READ_PRODUCT', description: 'View product information', resource: 'PRODUCT', action: 'READ' },
        { name: 'UPDATE_PRODUCT', description: 'Update product information', resource: 'PRODUCT', action: 'UPDATE' },
        { name: 'DELETE_PRODUCT', description: 'Delete products', resource: 'PRODUCT', action: 'DELETE' },
        { name: 'CREATE_ORDER', description: 'Create new orders', resource: 'ORDER', action: 'CREATE' },
        { name: 'READ_ORDER', description: 'View order information', resource: 'ORDER', action: 'READ' },
        { name: 'UPDATE_ORDER', description: 'Update order information', resource: 'ORDER', action: 'UPDATE' },
        { name: 'DELETE_ORDER', description: 'Delete orders', resource: 'ORDER', action: 'DELETE' },
        { name: 'CREATE_CATEGORY', description: 'Create new categories', resource: 'CATEGORY', action: 'CREATE' },
        { name: 'READ_CATEGORY', description: 'View category information', resource: 'CATEGORY', action: 'READ' },
        { name: 'UPDATE_CATEGORY', description: 'Update category information', resource: 'CATEGORY', action: 'UPDATE' },
        { name: 'DELETE_CATEGORY', description: 'Delete categories', resource: 'CATEGORY', action: 'DELETE' },
        { name: 'PROCESS_PAYMENT', description: 'Process payments', resource: 'PAYMENT', action: 'CREATE' },
        { name: 'READ_PAYMENT', description: 'View payment information', resource: 'PAYMENT', action: 'READ' },
        { name: 'REFUND_PAYMENT', description: 'Process refunds', resource: 'PAYMENT', action: 'UPDATE' },
    ];
    for (const permission of permissions) {
        await prisma.permission.upsert({
            where: { name: permission.name },
            update: {},
            create: permission,
        });
    }
    console.log('✅ Permissions created');
    const allPermissions = await prisma.permission.findMany();
    for (const permission of allPermissions) {
        await prisma.rolePermission.upsert({
            where: {
                roleId_permissionId: {
                    roleId: adminRole.id,
                    permissionId: permission.id,
                },
            },
            update: {},
            create: {
                roleId: adminRole.id,
                permissionId: permission.id,
            },
        });
    }
    const sellerPermissions = [
        'READ_USER', 'UPDATE_USER',
        'CREATE_PRODUCT', 'READ_PRODUCT', 'UPDATE_PRODUCT', 'DELETE_PRODUCT',
        'READ_ORDER', 'UPDATE_ORDER',
        'READ_CATEGORY',
        'READ_PAYMENT',
    ];
    for (const permissionName of sellerPermissions) {
        const permission = await prisma.permission.findUnique({
            where: { name: permissionName },
        });
        if (permission) {
            await prisma.rolePermission.upsert({
                where: {
                    roleId_permissionId: {
                        roleId: sellerRole.id,
                        permissionId: permission.id,
                    },
                },
                update: {},
                create: {
                    roleId: sellerRole.id,
                    permissionId: permission.id,
                },
            });
        }
    }
    const customerPermissions = [
        'READ_USER', 'UPDATE_USER',
        'READ_PRODUCT',
        'CREATE_ORDER', 'READ_ORDER',
        'READ_CATEGORY',
    ];
    for (const permissionName of customerPermissions) {
        const permission = await prisma.permission.findUnique({
            where: { name: permissionName },
        });
        if (permission) {
            await prisma.rolePermission.upsert({
                where: {
                    roleId_permissionId: {
                        roleId: customerRole.id,
                        permissionId: permission.id,
                    },
                },
                update: {},
                create: {
                    roleId: customerRole.id,
                    permissionId: permission.id,
                },
            });
        }
    }
    console.log('✅ Role permissions assigned');
    const categories = [
        {
            name: 'Drones',
            description: 'Complete drone systems and ready-to-fly models',
            image: null,
        },
        {
            name: 'Drone Parts',
            description: 'Components and replacement parts for drones',
            image: null,
        },
        {
            name: 'Tools & Accessories',
            description: 'Tools and accessories for drone maintenance and operation',
            image: null,
        },
        {
            name: 'IoT Devices',
            description: 'Internet of Things devices and sensors',
            image: null,
        },
        {
            name: 'Batteries & Power',
            description: 'Batteries, chargers, and power management systems',
            image: null,
        },
        {
            name: 'Cameras & Gimbals',
            description: 'Cameras, gimbals, and imaging equipment',
            image: null,
        },
    ];
    for (const category of categories) {
        await prisma.category.upsert({
            where: { name: category.name },
            update: {},
            create: category,
        });
    }
    console.log('✅ Categories created');
    console.log('🎉 Database seeding completed successfully!');
}
main()
    .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map