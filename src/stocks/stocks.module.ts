import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { StocksService } from './stocks.service';
import { StocksController } from './stocks.controller';

@Module({
  imports: [HttpModule],
  controllers: [StocksController],
  providers: [StocksService],
})
export class StocksModule {}
