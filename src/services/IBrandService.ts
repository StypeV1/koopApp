import { CompanyInfo, Product } from '../domain/models';


export interface IBrandService {
getProducts(): Promise<Product[]>;
getCompanyInfo(): Promise<CompanyInfo>;
}