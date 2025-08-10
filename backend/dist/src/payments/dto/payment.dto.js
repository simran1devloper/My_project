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
exports.RefundResponse = exports.PaymentConfirmationResponse = exports.PaymentIntentResponse = exports.ProcessRefundInput = exports.ConfirmPaymentInput = exports.CreatePaymentIntentInput = void 0;
const graphql_1 = require("@nestjs/graphql");
const class_validator_1 = require("class-validator");
let CreatePaymentIntentInput = class CreatePaymentIntentInput {
    orderId;
};
exports.CreatePaymentIntentInput = CreatePaymentIntentInput;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePaymentIntentInput.prototype, "orderId", void 0);
exports.CreatePaymentIntentInput = CreatePaymentIntentInput = __decorate([
    (0, graphql_1.InputType)()
], CreatePaymentIntentInput);
let ConfirmPaymentInput = class ConfirmPaymentInput {
    paymentIntentId;
};
exports.ConfirmPaymentInput = ConfirmPaymentInput;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ConfirmPaymentInput.prototype, "paymentIntentId", void 0);
exports.ConfirmPaymentInput = ConfirmPaymentInput = __decorate([
    (0, graphql_1.InputType)()
], ConfirmPaymentInput);
let ProcessRefundInput = class ProcessRefundInput {
    orderId;
    amount;
};
exports.ProcessRefundInput = ProcessRefundInput;
__decorate([
    (0, graphql_1.Field)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProcessRefundInput.prototype, "orderId", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float, { nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], ProcessRefundInput.prototype, "amount", void 0);
exports.ProcessRefundInput = ProcessRefundInput = __decorate([
    (0, graphql_1.InputType)()
], ProcessRefundInput);
let PaymentIntentResponse = class PaymentIntentResponse {
    clientSecret;
    paymentIntentId;
};
exports.PaymentIntentResponse = PaymentIntentResponse;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PaymentIntentResponse.prototype, "clientSecret", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], PaymentIntentResponse.prototype, "paymentIntentId", void 0);
exports.PaymentIntentResponse = PaymentIntentResponse = __decorate([
    (0, graphql_1.ObjectType)()
], PaymentIntentResponse);
let PaymentConfirmationResponse = class PaymentConfirmationResponse {
    success;
    orderId;
    status;
};
exports.PaymentConfirmationResponse = PaymentConfirmationResponse;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", Boolean)
], PaymentConfirmationResponse.prototype, "success", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PaymentConfirmationResponse.prototype, "orderId", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], PaymentConfirmationResponse.prototype, "status", void 0);
exports.PaymentConfirmationResponse = PaymentConfirmationResponse = __decorate([
    (0, graphql_1.ObjectType)()
], PaymentConfirmationResponse);
let RefundResponse = class RefundResponse {
    refundId;
    amount;
    status;
};
exports.RefundResponse = RefundResponse;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], RefundResponse.prototype, "refundId", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Float),
    __metadata("design:type", Number)
], RefundResponse.prototype, "amount", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], RefundResponse.prototype, "status", void 0);
exports.RefundResponse = RefundResponse = __decorate([
    (0, graphql_1.ObjectType)()
], RefundResponse);
//# sourceMappingURL=payment.dto.js.map