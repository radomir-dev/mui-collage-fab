import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CopyButton } from '../src/site/CopyButton';

const writeText = vi.fn<(text: string) => Promise<void>>();

const stubClipboard = () =>
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true,
  });

beforeEach(() => {
  writeText.mockReset().mockResolvedValue(undefined);
});

describe('CopyButton', () => {
  it('puts the text on the clipboard and shows the copied state', async () => {
    const user = userEvent.setup();
    stubClipboard();
    render(<CopyButton text="npm i mui-collage-fab" label="Copy install command" />);

    await user.click(screen.getByRole('button', { name: 'Copy install command' }));

    expect(writeText).toHaveBeenCalledWith('npm i mui-collage-fab');
    expect(screen.getByTestId('CheckIcon')).toBeInTheDocument();
  });

  it('stays in the copy state when the clipboard is denied', async () => {
    const user = userEvent.setup();
    stubClipboard();
    writeText.mockRejectedValue(new Error('denied'));
    render(<CopyButton text="npm i mui-collage-fab" label="Copy install command" />);

    await user.click(screen.getByRole('button', { name: 'Copy install command' }));

    expect(screen.getByTestId('ContentCopyIcon')).toBeInTheDocument();
  });
});
