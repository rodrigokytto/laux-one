import React from 'react';
import PontoClickBiometrico from '@/components/ultra/PontoClickBiometrico';

export const metadata = {
  title: 'PontoClick Ultra REP-P · Laux One',
  description: 'Controle de ponto eletrônico biométrico facial com liveness passivo e cerca virtual GPS (Portaria 671 MTE).',
};

export default function PontoBiometriaPage() {
  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <PontoClickBiometrico />
    </div>
  );
}
