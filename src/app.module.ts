import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { PropertyModule } from './property/property.module';
import { NotificationModule } from './notification/notification.module';
import { OrderModule } from './order/order.module';
import { ConsultationModule } from './consultation/consultation.module';

@Module({
  imports: [UserModule, PropertyModule, NotificationModule, OrderModule, ConsultationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
