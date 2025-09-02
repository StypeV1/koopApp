import { IBrandService } from './IBrandService';
import { CompanyInfo, Product } from '../domain/models';


const MOCK: Product[] = [
{ id: '1', name: 'Organik Zeytinyağı', price: 320, unit: '1 L', description: 'Soğuk sıkım, yerel üretim.' },
{ id: '2', name: 'Tam Buğday Unu', price: 35, unit: '1 kg', description: 'Taş değirmende öğütülmüş.' },
{ id: '3', name: 'Kuru Fasulye', price: 60, unit: '1 kg', description: 'Yüksek protein, yerel üretici.' },
{ id: '4', name: 'Tarhana', price: 75, unit: '500 g', description: 'Katkısız, geleneksel lezzet.' },
];


export class MockBrandService implements IBrandService {
async getProducts(): Promise<Product[]> {
return MOCK;
}
async getCompanyInfo(): Promise<CompanyInfo> {
return {
name: 'KoopMarket',
tagline: 'Üreticiden Tüketiciye Adil Zincir',
mission: 'Kooperatif üreticilerini doğrudan tüketiciyle buluşturmak.',
vision: 'Sürdürülebilir, şeffaf ve erişilebilir gıda ekosistemi.',
address: 'Atatürk Mah., No:12, Türkiye',
phone: '+90 555 555 55 55',
email: 'info@koopmarket.org',
};
}
}