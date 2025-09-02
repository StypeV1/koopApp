export type Product = {
id: string;
name: string;
price: number; // TL
unit: string; // kg, litre, adet
image?: string;
description?: string;
};


export type CompanyInfo = {
name: string;
tagline: string;
mission: string;
vision: string;
address: string;
phone: string;
email: string;
};