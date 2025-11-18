import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Product } from "./product.entity";
import { ProductService } from "./product.service";
import { ProductController } from "./product.controller";
import { CategoryModule } from "../categories/category.module";
import { Order } from "./entities/order.entity";
import { OrderService } from "./order.service";
import { OrderController } from "./order.controller";

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, Order]),
    CategoryModule
  ],
  providers: [OrderService],
  controllers: [OrderController]
})
export class OrderModule {}