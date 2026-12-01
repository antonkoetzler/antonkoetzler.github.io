import MainScreenBodySectionImage from '@/app/components/modules/main/components/MainScreenBodySectionImage';
import ImageStore from '@/app/stores/image-store';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('MainScreenBodySectionImage', () => {
  it('renders correctly', () => {
    const src = ImageStore.arch.src;
    const alt = ImageStore.arch.alt;

    render(<MainScreenBodySectionImage src={src} alt={alt} />);
    expect(screen.getByAltText(alt)).toBeInTheDocument();
    expect(screen.getByAltText(alt)).toHaveAttribute('src', src);
    expect(screen.getByAltText(alt)).toHaveAttribute('width', '45');
    expect(screen.getByAltText(alt)).toHaveAttribute('height', '45');
    expect(screen.getByAltText(alt)).toHaveClass('object-contain');
    expect(screen.getByAltText(alt)).not.toHaveClass('rounded-[20%]');
  });

  it('renders with rounded corners', () => {
    const src = ImageStore.ollyolly.src;
    const alt = ImageStore.ollyolly.alt;

    render(<MainScreenBodySectionImage src={src} alt={alt} rounded />);
    expect(screen.getByAltText(alt)).toHaveClass('rounded-[20%]');
  });
});
