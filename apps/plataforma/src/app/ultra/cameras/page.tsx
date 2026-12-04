import React from 'react';
import MultiCameraLiveView from '@/components/ultra/MultiCameraLiveView';

export const metadata = {
  title: 'Multi-Camera Live View · Ultra IA Laux One',
  description: 'Monitoramento em tempo real de câmeras RTSP do Pavilhão Show Safra MT e canteiros de montagem.',
};

export default function CamerasPage() {
  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <MultiCameraLiveView />
    </div>
  );
}
