import { useEffect, useRef } from 'react';
import { Brand } from './shared';

export interface CustomFullScreenLoadingProps {
  /** Mensaje del proceso. Sin texto se anuncia «Cargando» al lector de pantalla. */
  text?: string;
}

/**
 * Carga de pantalla completa, opaca y sin dependencias de datos ni temporizadores.
 * Usar en lugar del contenido mientras los datos iniciales no estén disponibles:
 * if (isPending) return <CustomFullScreenLoading text="Cargando tu taller…" />;
 * También puede usarse como fallback de Suspense o pendingComponent de una ruta.
 * El momento de mostrarla y retirarla lo controla el proceso que la utiliza.
 */
export function CustomFullScreenLoading({ text }: CustomFullScreenLoadingProps) {
  const screen = useRef<HTMLDivElement>(null);
  const message = text?.trim();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    screen.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <div
      ref={screen}
      className="custom-fullscreen-loading"
      tabIndex={-1}
      onKeyDown={event => { if (event.key === 'Tab') event.preventDefault(); }}
      data-testid="custom-fullscreen-loading"
    >
      <div className="fullscreen-loading-content">
        <div className="fullscreen-loading-brand" aria-hidden="true"><Brand /></div>
        <div className="fullscreen-loading-indicator" aria-hidden="true">
          <span className="fullscreen-loading-ring" />
          <span className="fullscreen-loading-core" />
        </div>
        <div className="fullscreen-loading-message" role="status" aria-live="polite" aria-atomic="true" aria-busy="true">
          {message ? <p>{message}</p> : <span className="sr-only">Cargando</span>}
        </div>
      </div>
    </div>
  );
}

export default CustomFullScreenLoading;