import { Controller, Get } from '@nestjs/common';
import { Stock, StocksService } from './stocks.service';

@Controller('stocks')
export class StocksController {
  constructor(private readonly stocksService: StocksService) {}

  @Get()
  async getStocks(): Promise<Stock[]> {
    return this.stocksService.getStockData();
  }
}
