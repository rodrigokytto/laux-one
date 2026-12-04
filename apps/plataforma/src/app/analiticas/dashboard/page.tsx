import React from 'react';
import SecurityAnalytics from '@/components/ultra/SecurityAnalytics';

export const metadata = {
  title: 'Painel Executivo de Analíticas & IA · Laux One',
  description: 'Consolidação de fluxo de pessoas, fiscalização veicular, conformidade de segurança e telemetria GCP Cloud Run.',
};

export default function AnalyticsDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <SecurityAnalytics />
    </div>
  );
}
