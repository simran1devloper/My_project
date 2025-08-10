import { OrderService } from './order.service';
import { CreateOrderInput, Order } from './dto/order.dto';
export declare class OrderResolver {
    private orderService;
    constructor(orderService: OrderService);
    createOrder(createOrderInput: CreateOrderInput, context: any): Promise<Order>;
    getOrder(id: string, context: any): Promise<Order>;
    getUserOrders(limit: number, offset: number, context: any): Promise<Order[]>;
    updateOrderStatus(orderId: string, status: string): Promise<Order>;
}
