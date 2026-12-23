import { net, protocol } from 'electron/main';
import { store } from '../store';
import path from 'node:path';

protocol.registerSchemesAsPrivileged([{
  scheme: 'asset',
  privileges: {
    bypassCSP: true,
    corsEnabled: true,
    secure: true,
    standard: true,
    supportFetchAPI: true,
  },
}]);

export function handleAssetProtocol() {
  protocol.handle('asset', async req => {
    const assetPath = req.url.replace('asset:', '');
    const targetPath = `file://${store.get('assetsDir')}${assetPath}`;
    const fallback = `file://${path.join(__dirname, '../../resources/icon.png')}`;
    try {
      return await net.fetch(targetPath);
    } catch {
      return await net.fetch(fallback);
    }
  });
}
