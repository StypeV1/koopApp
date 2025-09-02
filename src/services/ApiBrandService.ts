import { IBrandService } from './IBrandService';
import { CompanyInfo, Product } from '../domain/models';


export class ApiBrandService implements IBrandService {
constructor(private baseUrl: string) {}
async getProducts(): Promise<Product[]> {
const res = await fetch(`${this.baseUrl}/products`);
if (!res.ok) throw new Error('Failed to fetch products');
return res.json();
}
async getCompanyInfo(): Promise<CompanyInfo> {
const res = await fetch(`${this.baseUrl}/company`);
if (!res.ok) throw new Error('Failed to fetch company info');
return res.json();
}
}