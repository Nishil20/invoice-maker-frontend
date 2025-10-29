import { BusinessSettings } from '@/types/invoice';

const SETTINGS_KEY = 'business_settings';

const DEFAULT_SETTINGS: BusinessSettings = {
  company_name: 'Your Company Name',
  company_email: 'your@email.com',
  company_address: '123 Business Street, City, State 12345',
  company_phone: '+1 (555) 123-4567',
  company_tax_id: 'TAX-ID-12345',
  default_tax_percent: 18,
};

export function getBusinessSettings(): BusinessSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Error loading settings:', error);
    return DEFAULT_SETTINGS;
  }
}

export function saveBusinessSettings(settings: BusinessSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
}

