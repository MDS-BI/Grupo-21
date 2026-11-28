// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { mountMarkup, startApp } from '../helpers/app-fixture.js';

function snapshotErpStorage() {
  return Object.keys(localStorage)
    .filter((key) => key.startsWith('erp.'))
    .sort()
    .map((key) => [key, localStorage.getItem(key)]);
}

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  mountMarkup();
});

describe('RootSouth demo footer', () => {
  it('renders a single footer after main with the demo identity strings', async () => {
    await startApp();

    const footers = document.querySelectorAll('footer.site-footer');
    expect(footers).toHaveLength(1);

    const footer = footers[0];
    expect(footer.parentElement).toBe(document.body);
    expect(document.querySelector('main.site-main').nextElementSibling).toBe(footer);
    expect(footer.querySelector('.site-footer__eyebrow').textContent).toBe('ROOTSOUTH® · DATOS DE DEMOSTRACIÓN');
    expect(footer.querySelector('.site-footer__title').textContent).toBe('SOBRE NOSOTROS');
    expect(footer.querySelector('.site-footer__description').textContent).toBe(
      'RootSouth es una marca ficticia de indumentaria urbana con base en Santiago, Chile, que diseña prendas cómodas, duraderas y fáciles de combinar.'
    );
    expect(footer.querySelector('.site-footer__legal').textContent).toBe(
      'ROOTSOUTH© 2026 · EMPRESA DE DEMOSTRACIÓN · TODOS LOS DATOS SON FICTICIOS'
    );
  });

  it('renders the three about columns with the required demo content', async () => {
    await startApp();

    const columns = document.querySelectorAll('footer.site-footer .site-footer__column');
    expect(columns).toHaveLength(3);
    expect(Array.from(columns, (column) => column.querySelector('.site-footer__column-title').textContent)).toEqual([
      'NUESTRA HISTORIA',
      'POR QUÉ ELEGIRNOS',
      'CONTACTO'
    ]);

    const [history, whyUs, contact] = columns;
    expect(history.textContent).toContain(
      'Nació en 2019 como un taller de knitwear y polerones hasta lanzar una colección anual para todo el país.'
    );
    expect(history.querySelector('.site-footer__note').textContent).toBe(
      'Información creada solo para esta tienda de ejemplo.'
    );

    expect(Array.from(whyUs.querySelectorAll('li'), (item) => item.textContent)).toEqual([
      'Envío gratis sobre $99.000 CLP',
      'Despacho a todo Chile',
      'Cambios y devoluciones fáciles',
      'Cupón de bienvenida BIENVENIDO10'
    ]);

    expect(Array.from(contact.querySelectorAll('li'), (item) => item.textContent)).toEqual([
      'Correo: hola@rootsouth.example',
      'Teléfono: +56 9 0000 0000',
      'Dirección: Av. Providencia 1234, Santiago',
      'Horario: lunes a viernes, 09:00–18:00'
    ]);
  });

  it('keeps the footer outside app views and inert for storage and roles', async () => {
    localStorage.setItem('erp.role', 'sales');
    await startApp();

    const footer = document.querySelector('footer.site-footer');
    expect(footer.getAttribute('aria-labelledby')).toBe('about-title');
    expect(document.getElementById('about-title')).toBe(footer.querySelector('.site-footer__title'));
    expect(footer.closest('.view')).toBeNull();
    ['product-catalog', 'cart', 'coupon-area'].forEach((id) => {
      expect(footer.contains(document.getElementById(id))).toBe(false);
    });
    expect(
      footer.querySelector('button, input, a, form, [data-view], [data-requires], [data-action], [id^="cart-"], [id^="coupon-"]')
    ).toBeNull();

    const before = snapshotErpStorage();
    footer.click();
    footer.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(snapshotErpStorage()).toEqual(before);
    expect(localStorage.getItem('erp.role')).toBe('sales');
  });

  it('uses the existing visual tokens and a responsive column grid', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');
    const columnsRule = css.match(/\.site-footer__columns\s*\{([\s\S]*?)\}/)?.[1] ?? '';
    const mobileMedia = css.match(/@media \(max-width: 720px\) \{([\s\S]*?)\n\}/)?.[1] ?? '';

    expect(css).toContain('border-top: 1px solid var(--text)');
    expect(css).toContain('background: var(--surface-dim)');
    expect(columnsRule).toContain('repeat(auto-fit, minmax(220px, 1fr))');
    expect(columnsRule).toContain('gap: clamp(1.5rem, 4vw, 3rem)');
    expect(mobileMedia).toMatch(/\.site-footer__columns\s*\{[^}]*grid-template-columns:\s*1fr/s);
  });
});
