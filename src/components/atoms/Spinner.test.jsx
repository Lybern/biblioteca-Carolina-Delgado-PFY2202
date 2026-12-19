import { render } from '@testing-library/react';
import Spinner from './Spinner';

describe('atoms/Spinner', () => {
  test('renderiza SVG decorativo con aria-hidden y tamaños soportados', () => {
    const { container, rerender } = render(<Spinner tamano="lg" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg.getAttribute('class')).toContain('h-9 w-9');

    rerender(<Spinner tamano="invalido" />);
    expect(container.querySelector('svg').getAttribute('class')).toContain(
      'h-6 w-6'
    );
  });
});
