import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
const root=process.cwd();
describe('Política PWA',()=>{
  it('tem manifest, ícones e política de atualização por prompt',()=>{
    const source=readFileSync(path.join(root,'vite.config.ts'),'utf8');
    expect(source).toContain("registerType: 'prompt'");
    expect(source).toContain("runtimeCaching: []");
    expect(source).toContain("skipWaiting: false");
    expect(source).toContain("display: 'standalone'");
    expect(source).toContain("background_color: '#F8FAF9'");
    expect(source).toContain("theme_color: '#034F3B'");
    expect(existsSync(path.join(root,'public/icons/icon-192.png'))).toBe(true);
    expect(existsSync(path.join(root,'public/icons/icon-512.png'))).toBe(true);
    expect(existsSync(path.join(root,'public/icons/icon-maskable.png'))).toBe(true);
    expect(existsSync(path.join(root,'public/icons/apple-touch-icon.png'))).toBe(true);
  });
  it('não configura caching de API ou credenciais',()=>{
    const source=readFileSync(path.join(root,'vite.config.ts'),'utf8');
    expect(source).not.toContain('NetworkFirst');
    expect(source).not.toContain('CacheFirst');
  });
});
