import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { CustomFullScreenLoading } from '@/components/rafiplus/CustomFullScreenLoading';

afterEach(cleanup);

describe('CustomFullScreenLoading', () => {
  it('permite omitir el texto y anuncia la carga', () => {
    render(<CustomFullScreenLoading />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true');
  });

  it('actualiza el mensaje sin reiniciar la pantalla', () => {
    const { rerender } = render(<CustomFullScreenLoading text="Cargando vehículos…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando vehículos…');
    rerender(<CustomFullScreenLoading text="Guardando recepción…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Guardando recepción…');
  });

  it('bloquea el desplazamiento y devuelve el foco al terminar', () => {
    const button = document.createElement('button');
    document.body.append(button);
    document.body.style.overflow = 'auto';
    button.focus();
    const { unmount } = render(<CustomFullScreenLoading />);
    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByTestId('custom-fullscreen-loading')).toHaveFocus();
    unmount();
    expect(document.body.style.overflow).toBe('auto');
    expect(button).toHaveFocus();
    button.remove();
    document.body.style.overflow = '';
  });

  it('se puede renderizar en el servidor sin acceder al navegador', () => {
    expect(renderToString(<CustomFullScreenLoading text="Cargando tu taller…" />)).toContain('Cargando tu taller…');
  });
});