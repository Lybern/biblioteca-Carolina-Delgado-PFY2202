import { render, screen } from '@testing-library/react';
import TarjetaEstadistica from './TarjetaEstadistica';

describe('molecules/TarjetaEstadistica', () => {
  test('renderiza etiqueta, valor y detalle con tono aplicado', () => {
    render(
      <TarjetaEstadistica
        etiqueta="Copias disponibles"
        valor={82}
        detalle="Ejemplares listos"
        tono="emerald"
        testId="kpi-test"
      />
    );

    const card = screen.getByTestId('kpi-test');
    expect(card).toHaveTextContent('Copias disponibles');
    expect(card).toHaveTextContent('82');
    expect(card).toHaveTextContent('Ejemplares listos');
    expect(card.className).toContain('bg-emerald-50/70');
  });
});
