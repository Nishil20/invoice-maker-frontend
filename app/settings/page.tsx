'use client';

import { useState, useEffect } from 'react';
import { getBusinessSettings, saveBusinessSettings } from '@/lib/settings';
import { BusinessSettings } from '@/types/invoice';

export default function SettingsPage() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    setSettings(getBusinessSettings());
  }, []);

  const handleChange = (field: keyof BusinessSettings, value: string | number) => {
    if (settings) {
      setSettings({ ...settings, [field]: value });
    }
  };

  const handleSave = () => {
    if (settings) {
      setIsSaving(true);
      saveBusinessSettings(settings);
      setSaveMessage('Settings saved successfully!');
      setIsSaving(false);

      setTimeout(() => {
        setSaveMessage('');
      }, 3000);
    }
  };

  if (!settings) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="retro-window-light rounded-2xl p-12 text-center relative">
          <div className="absolute top-4 left-4 text-4xl floating">⚙️</div>
          <div className="absolute top-4 right-4 text-4xl sparkle">✨</div>
          <p className="text-purple-700 dark:text-purple-300 text-xl font-bold">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="retro-window-light rounded-2xl p-8 mb-8 relative overflow-hidden">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
          Business Settings
        </h1>
        <p className="text-lg text-purple-700 dark:text-purple-300 font-semibold">
          Configure your business details
        </p>
      </div>

      <div className="retro-window-light rounded-2xl p-8 relative">
        <p className="text-purple-700 dark:text-purple-300 font-bold mb-6 text-lg">
          Configure your business details that will appear on all invoices.
        </p>

        <div className="space-y-6">
          {/* Company Name */}
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              🏢 Company Name *
            </label>
            <input
              type="text"
              value={settings.company_name}
              onChange={(e) => handleChange('company_name', e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
              required
            />
          </div>

          {/* Company Email */}
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              ✉️ Company Email *
            </label>
            <input
              type="email"
              value={settings.company_email}
              onChange={(e) => handleChange('company_email', e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
              required
            />
          </div>

          {/* Company Address */}
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              🏠 Company Address *
            </label>
            <textarea
              value={settings.company_address}
              onChange={(e) => handleChange('company_address', e.target.value)}
              rows={3}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
              required
            />
          </div>

          {/* Company Phone */}
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              📞 Company Phone *
            </label>
            <input
              type="tel"
              value={settings.company_phone}
              onChange={(e) => handleChange('company_phone', e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
              required
            />
          </div>

          {/* Company Tax ID */}
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              🔢 Tax ID / GST Number *
            </label>
            <input
              type="text"
              value={settings.company_tax_id}
              onChange={(e) => handleChange('company_tax_id', e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
              required
            />
          </div>

          {/* Default Tax Percentage */}
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              📊 Default Tax Percentage (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={settings.default_tax_percent}
              onChange={(e) =>
                handleChange('default_tax_percent', Number(e.target.value))
              }
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
            />
            <p className="text-sm text-purple-600 dark:text-purple-400 mt-2 font-semibold">
              💡 This will be pre-filled when creating new invoices
            </p>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="retro-button px-8 py-3 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 dark:from-green-600 dark:via-emerald-600 dark:to-teal-600 text-white rounded-xl font-bold disabled:opacity-50"
          >
            {isSaving ? '💾 Saving...' : '💾 Save Settings'}
          </button>

          {saveMessage && (
            <span className="ml-4 px-4 py-2 bg-gradient-to-r from-green-300 to-emerald-300 dark:from-green-700 dark:to-emerald-700 text-purple-900 dark:text-purple-100 rounded-lg font-bold border-2 border-purple-400 inline-block">
              ✅ {saveMessage}
            </span>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-8 p-6 bg-gradient-to-r from-blue-200 via-cyan-200 to-teal-200 dark:from-blue-900/30 dark:via-cyan-900/30 dark:to-teal-900/30 border-4 border-purple-400 rounded-2xl relative">
          <p className="text-sm text-purple-900 dark:text-purple-100 font-bold">
            <strong className="text-lg">Note:</strong> All settings are stored locally in your browser.
            Your data is private and will not be sent to any server.
          </p>
        </div>
      </div>
    </div>
  );
}

