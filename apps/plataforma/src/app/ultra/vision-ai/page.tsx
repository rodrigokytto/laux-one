import React from 'react';
import VisionAIDetection from '@/components/ultra/VisionAIDetection';

export const metadata = {
  title: 'Detecção IA & Auditoria de EPIs · Ultra Vision Laux One',
  description: 'Auditoria contínua de segurança do trabalho (NR-10, NR-12, NR-35), reconhecimento facial e OCR/LPR de placas.',
};

export default function VisionAIPage() {
  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <VisionAIDetection />
    </div>
  );
}
