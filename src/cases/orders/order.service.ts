import { Repository } from "typeorm";
import { Order } from "./order.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class OrderService {

  constructor(
    @InjectRepository(Order)
    private repository: Repository<Order>
  ) {}

  findAll(custumerId?: string): Promise<Order[]> {
    if (custumerId) {
      return this.repository.find({
        where: {
          custumerId: custumerId
        }
      });
    } 
  }

  findById(id: string): Promise<Order | null> {
    return this.repository.findOneBy({id: id});
  }


  save(order: Order): Promise<Order> {
    const total = order.items.reduce((sum, item) => {
    return sum + Number(OrderItem.quantity) * Number(OrderItem.value);
    }, 0);
    order.total = total;
    return this.repository.save(order);

  }

  async remove(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}