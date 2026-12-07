import {readdirSync} from 'node:fs';
import path from 'node:path';
import {describe, it, expect} from 'vitest';
import {Header} from '@/components/layout/header';
import {renderWithProviders, screen} from '@/test/integration';

describe('Header', () => {
  it('renders the name and title', () => {
    renderWithProviders(<Header />);
    expect(screen.getAllByText('Favour Akpasi').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Software Engineer').length).toBeGreaterThan(0);
  });

  it('renders the resume link', () => {
    renderWithProviders(<Header />);
    const resumeLinks = screen
      .getAllByRole('link')
      .filter(link =>
        link.getAttribute('href')?.includes('Favour_Akpasi_resume.pdf'),
      );
    expect(resumeLinks.length).toBeGreaterThan(0);
  });

  it('links the resume to a file in public/ with the exact same casing', () => {
    renderWithProviders(<Header />);
    const hrefs = screen
      .getAllByRole('link')
      .map(link => link.getAttribute('href') ?? '')
      .filter(href => href.endsWith('.pdf'));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      const {dir, base} = path.posix.parse(href);
      // readdir returns the real file names, so this catches a casing mismatch
      // that macOS ignores but Vercel serves as a 404.
      expect(readdirSync(path.join(process.cwd(), 'public', dir))).toContain(
        base,
      );
    }
  });
});
