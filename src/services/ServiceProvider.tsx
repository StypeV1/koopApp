import React, { createContext, useContext, useMemo } from 'react';
import { IBrandService } from './IBrandService';
import { MockBrandService } from './MockBrandService';
import { ApiBrandService } from './ApiBrandService';


const useApi = process.env.EXPO_PUBLIC_USE_API === 'true';
const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';


const defaultServices = {
brandService: (useApi ? new ApiBrandService(BASE_URL) : new MockBrandService()) as IBrandService,
};


const ServiceContext = createContext<typeof defaultServices | null>(null);


export const ServiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
const services = useMemo(() => defaultServices, []);
return <ServiceContext.Provider value={services}>{children}</ServiceContext.Provider>;
};


export const useServices = () => {
const ctx = useContext(ServiceContext);
if (!ctx) throw new Error('useServices must be used within ServiceProvider');
return ctx;
};