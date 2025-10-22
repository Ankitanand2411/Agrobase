import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { baseSepolia } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'AgroBase',
  projectId: '57d0176cf94ec431dda2cb34c25569a7',
  chains: [baseSepolia],
  ssr: false,
});
