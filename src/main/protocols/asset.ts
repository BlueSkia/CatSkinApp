import { net, protocol } from 'electron/main';
import { store } from '../store';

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
  protocol.handle('asset', req => {
    const assetPath = req.url.replace('asset:', '');
    const targetPath = `file://${store.get('assetsDir')}${assetPath}`;
    return net.fetch(targetPath);
  });
}
