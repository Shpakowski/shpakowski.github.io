import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@/config/i18n';
import { ProjectsSection } from './projects-section';

describe('ProjectsSection', () => {
  it('renders flagship MCP COOP card spanning full width above the 4 mobile projects', () => {
    render(<ProjectsSection />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(5);

    const flagshipLink = links[0];
    expect(flagshipLink).toHaveAttribute('href', 'https://mcpcoop.org/');
    expect(flagshipLink.className).toContain('sm:col-span-2');

    // Header logo + light and dark preview images
    const images = flagshipLink.querySelectorAll('img');
    expect(images).toHaveLength(3);
    expect(images[0]).toHaveAttribute('src', '/logos/mcp-coop-header-logo.png');
  });
});
