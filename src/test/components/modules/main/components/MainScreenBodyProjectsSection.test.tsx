import MainScreenBodyProjectsSection from '@/app/components/modules/main/components/MainScreenBodyProjectsSection';
import i18n from '@/i18n';
import {
  cleanup,
  render,
  screen,
  waitFor,
  fireEvent,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mockRepos = [
  {
    id: 1,
    name: 'portfolio',
    description: 'My Portfolio',
    html_url: 'https://git.myoro.com.br/flqn/portfolio',
    language: 'TypeScript',
    topics: ['typescript', 'react', 'vite'],
  },
  {
    id: 2,
    name: 'myoro_matchup',
    description: 'An application to gather your friends for organized sports.',
    html_url: 'https://git.myoro.com.br/flqn/myoro_matchup',
    language: 'Dart',
    topics: ['dart', 'flutter'],
  },
  {
    id: 3,
    name: '.profile',
    description: '',
    html_url: 'https://git.myoro.com.br/flqn/.profile',
    language: '',
    topics: ['markdown'],
  },
  {
    id: 4,
    name: 'dotfiles',
    description: 'My home directories',
    html_url: 'https://git.myoro.com.br/flqn/dotfiles',
    language: 'Lua',
    topics: null,
  },
  {
    id: 5,
    name: 'empty_lang_repo',
    description: '',
    html_url: 'https://git.myoro.com.br/flqn/empty_lang_repo',
    language: '',
    topics: [],
  },
];

describe('MainScreenBodyProjectsSection', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      json: () => Promise.resolve(mockRepos),
    } as Response);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders repos from API including dot-prefixed repos', async () => {
    render(<MainScreenBodyProjectsSection />);
    expect(screen.getByText(i18n.t('projectsTitle'))).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith(
      'https://git.myoro.com.br/api/v1/users/antonkoetzler/repos?sort=updated&limit=50'
    );

    await waitFor(() => {
      expect(screen.getByText('portfolio')).toBeInTheDocument();
    });

    expect(screen.getByText('myoro_matchup')).toBeInTheDocument();
    expect(screen.getByText('.profile')).toBeInTheDocument();
    expect(screen.getByText('dotfiles')).toBeInTheDocument();
    expect(screen.getByText('empty_lang_repo')).toBeInTheDocument();

    const portfolioLink = screen.getByText('portfolio').closest('a');
    expect(portfolioLink).toHaveAttribute(
      'href',
      'https://git.myoro.com.br/flqn/portfolio'
    );
  });

  it('shows repo descriptions when available', async () => {
    render(<MainScreenBodyProjectsSection />);

    await waitFor(() => {
      expect(screen.getByText('portfolio')).toBeInTheDocument();
    });

    expect(screen.getByText('My Portfolio')).toBeInTheDocument();
    expect(
      screen.getByText(
        'An application to gather your friends for organized sports.'
      )
    ).toBeInTheDocument();
    expect(screen.getByText('My home directories')).toBeInTheDocument();
  });

  it('filters repos by search', async () => {
    render(<MainScreenBodyProjectsSection />);

    await waitFor(() => {
      expect(screen.getByText('portfolio')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(
      i18n.t('projectsSearchPlaceholder')
    );
    fireEvent.change(searchInput, { target: { value: 'myoro' } });

    expect(screen.getByText('myoro_matchup')).toBeInTheDocument();
    expect(screen.queryByText('portfolio')).not.toBeInTheDocument();
    expect(screen.queryByText('dotfiles')).not.toBeInTheDocument();
  });

  it('filters repos by topic via dropdown', async () => {
    render(<MainScreenBodyProjectsSection />);

    await waitFor(() => {
      expect(screen.getByText('portfolio')).toBeInTheDocument();
    });

    // Open the filter dropdown
    const filterButton = screen.getByText(i18n.t('projectsFilterAll'));
    fireEvent.click(filterButton);

    // Select dart topic
    const dartOption = screen.getByRole('button', { name: /dart/i });
    fireEvent.click(dartOption);

    expect(screen.getByText('myoro_matchup')).toBeInTheDocument();
    expect(screen.queryByText('portfolio')).not.toBeInTheDocument();

    // Open dropdown again and click the same topic to toggle off
    fireEvent.click(screen.getByText('dart'));
    const dartToggleOff = screen
      .getAllByText('dart')
      .find((el) => el.closest('.absolute'))!;
    fireEvent.click(dartToggleOff);
    expect(screen.getByText('portfolio')).toBeInTheDocument();
    expect(screen.getByText('myoro_matchup')).toBeInTheDocument();

    // Filter by dart again, then use the All button in dropdown to reset
    const filterBtn2 = screen
      .getAllByText(i18n.t('projectsFilterAll'))
      .find((el) => el.tagName === 'BUTTON' && el.closest('.relative'))!;
    fireEvent.click(filterBtn2);
    const dartOption2 = screen
      .getAllByText('dart')
      .find((el) => el.closest('.absolute'))!;
    fireEvent.click(dartOption2);
    expect(screen.queryByText('portfolio')).not.toBeInTheDocument();

    // Open dropdown and click All
    fireEvent.click(screen.getByText('dart'));
    const allOption = screen
      .getAllByText(i18n.t('projectsFilterAll'))
      .find((el) => el.closest('.absolute'))!;
    fireEvent.click(allOption);
    expect(screen.getByText('portfolio')).toBeInTheDocument();
  });

  it('paginates repos when more than per-page limit', async () => {
    const manyRepos = Array.from({ length: 12 }, (_, i) => ({
      id: i + 100,
      name: `repo_${i}`,
      description: '',
      html_url: `https://git.myoro.com.br/flqn/repo_${i}`,
      language: 'TypeScript',
      topics: [] as string[],
    }));
    vi.spyOn(global, 'fetch').mockResolvedValue({
      json: () => Promise.resolve(manyRepos),
    } as Response);

    render(<MainScreenBodyProjectsSection />);

    await waitFor(() => {
      expect(screen.getByText('repo_0')).toBeInTheDocument();
    });

    expect(screen.getByText('repo_9')).toBeInTheDocument();
    expect(screen.queryByText('repo_10')).not.toBeInTheDocument();
    expect(screen.getByText('1 / 2')).toBeInTheDocument();

    // Click > to go to next page
    fireEvent.click(screen.getByText('>'));
    expect(screen.getByText('repo_10')).toBeInTheDocument();
    expect(screen.getByText('repo_11')).toBeInTheDocument();
    expect(screen.queryByText('repo_0')).not.toBeInTheDocument();

    // Click < to go back
    fireEvent.click(screen.getByText('<'));
    expect(screen.getByText('repo_0')).toBeInTheDocument();

    // Navigate to page 2 then search — should reset to page 1
    fireEvent.click(screen.getByText('>'));
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    const searchInput = screen.getByPlaceholderText(
      i18n.t('projectsSearchPlaceholder')
    );
    fireEvent.change(searchInput, { target: { value: 'repo_1' } });
    expect(screen.getByText('repo_1')).toBeInTheDocument();
  });

  it('allows changing per-page count', async () => {
    const manyRepos = Array.from({ length: 30 }, (_, i) => ({
      id: i + 100,
      name: `repo_${i}`,
      description: '',
      html_url: `https://git.myoro.com.br/flqn/repo_${i}`,
      language: 'TypeScript',
      topics: [] as string[],
    }));
    vi.spyOn(global, 'fetch').mockResolvedValue({
      json: () => Promise.resolve(manyRepos),
    } as Response);

    render(<MainScreenBodyProjectsSection />);

    await waitFor(() => {
      expect(screen.getByText('repo_0')).toBeInTheDocument();
    });

    // Default is 10 per page
    expect(screen.getByText('repo_9')).toBeInTheDocument();
    expect(screen.queryByText('repo_10')).not.toBeInTheDocument();

    // Open per-page dropdown and select 25
    fireEvent.click(screen.getByText('10'));
    fireEvent.click(screen.getByText('25'));

    expect(screen.getByText('repo_0')).toBeInTheDocument();
    expect(screen.getByText('repo_24')).toBeInTheDocument();
    expect(screen.queryByText('repo_25')).not.toBeInTheDocument();
  });

  it('closes dropdowns when clicking outside', async () => {
    const manyRepos = Array.from({ length: 12 }, (_, i) => ({
      id: i + 100,
      name: `repo_${i}`,
      description: '',
      html_url: `https://git.myoro.com.br/flqn/repo_${i}`,
      language: 'TypeScript',
      topics: ['typescript'] as string[],
    }));
    vi.spyOn(global, 'fetch').mockResolvedValue({
      json: () => Promise.resolve(manyRepos),
    } as Response);

    render(<MainScreenBodyProjectsSection />);

    await waitFor(() => {
      expect(screen.getByText('repo_0')).toBeInTheDocument();
    });

    // Open per-page dropdown
    fireEvent.click(screen.getByText('10'));
    expect(screen.getByText('25')).toBeInTheDocument();

    // Click outside to close it
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText('25')).not.toBeInTheDocument();

    // Open filter dropdown — verify dropdown menu appears
    const filterTrigger = screen
      .getAllByText(i18n.t('projectsFilterAll'))
      .find((el) => el.tagName === 'BUTTON' && el.closest('.relative'))!;
    fireEvent.click(filterTrigger);
    const dropdownMenu = filterTrigger
      .closest('.relative')
      ?.querySelector('.absolute');
    expect(dropdownMenu).toBeInTheDocument();

    // Click outside to close it
    fireEvent.mouseDown(document.body);
    const closedMenu = filterTrigger
      .closest('.relative')
      ?.querySelector('.absolute');
    expect(closedMenu).toBeNull();
  });

  it('handles fetch failure gracefully', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('Network error'));

    render(<MainScreenBodyProjectsSection />);
    expect(screen.getByRole('status')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });
  });
});
