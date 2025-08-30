import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { CurrencyType } from './types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('currency')
  async getCurrency(): Promise<CurrencyType[]> {
    const response = await fetch(process.env.MONOBANK_URL + '/bank/currency');
    const data = (await response.json()) as CurrencyType[];
    console.log(data);
    return data;
  }
  @Get('user')
  async getUser(): Promise<any> {
    const response = await fetch(
      process.env.MONOBANK_URL + '/personal/client-info',
      {
        headers: {
          'X-Token': process.env.MONOBANK_TOKEN ?? '',
        },
      },
    );
    const data = await response.json();
    console.log(data);
    return data;
  }
  @Get('user/transactions')
  async getTransactions(@Query('account') account: string): Promise<any> {
    const from = new Date().getTime() - 1 * 24 * 60 * 60 * 1000;
    const to = new Date().getTime();
    const response = await fetch(
      process.env.MONOBANK_URL + `/personal/statement/${account}/${from}/${to}`,
      {
        headers: {
          'X-Token': process.env.MONOBANK_TOKEN ?? '',
        },
      },
    );
    const data = await response.json();
    console.log(data);
    return data;
  }
}
