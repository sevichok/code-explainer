import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExplainService } from './explain/explain.service';
import { ExplainController } from './explain/explain.controller';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, ExplainController],
  providers: [AppService, ExplainService],
})
export class AppModule {}
