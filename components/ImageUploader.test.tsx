import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ImageUploader } from './ImageUploader';
import React from 'react';

// Mock URL.createObjectURL since it's not available in jsdom environment by default
global.URL.createObjectURL = vi.fn(() => 'mock-url');
global.URL.revokeObjectURL = vi.fn();

describe('ImageUploader', () => {
  it('renders correctly', () => {
    render(<ImageUploader onGenerate={() => {}} error={null} />);
    expect(screen.getByText('1. Upload Image')).toBeInTheDocument();
    expect(screen.getByText('2. Describe the Object to Model')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /generate 3d model/i })).toBeDisabled();
  });

  it('enables button when image and prompt are provided', async () => {
    const onGenerate = vi.fn();
    render(<ImageUploader onGenerate={onGenerate} error={null} />);

    const file = new File(['hello'], 'hello.png', { type: 'image/png' });
    const input = screen.getByLabelText(/1. Upload Image/i);

    fireEvent.change(input, { target: { files: [file] } });

    const promptInput = screen.getByPlaceholderText("e.g., 'the red coffee mug'");
    fireEvent.change(promptInput, { target: { value: 'A cool mug' } });

    // Wait for the button to be enabled
    await waitFor(() => {
        expect(screen.getByRole('button', { name: /generate 3d model/i })).not.toBeDisabled();
    });

    fireEvent.click(screen.getByRole('button', { name: /generate 3d model/i }));

    expect(onGenerate).toHaveBeenCalledWith(file, 'A cool mug');
  });

  it('displays error message', () => {
    render(<ImageUploader onGenerate={() => {}} error="Something went wrong" />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });
});
