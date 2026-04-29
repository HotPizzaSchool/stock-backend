import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

export type Stock = {
  symbol: string;
  price: number;
};

@Injectable()
export class StocksService {
  constructor(private httpService: HttpService) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  async getStockData(): Promise<Stock[]> {
    return [
      { symbol: 'AAPL', price: 421 },
      { symbol: 'TSLA', price: 111 },
      { symbol: 'GOOGL', price: 6161 },
    ];
  }
}
