```typescript
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Home from './Home';

describe('Home page component', () => {
  it('renders hero section', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { name: /introduction to ai startup/i })).toBeInTheDocument();
  });

  it('renders pricing section with plans', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { name: /pricing plans/i })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3); // assuming 3 plans
  });

  it('renders waitlist section with sign up form', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { name: /waitlist/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });

  it('calls sign up function when form is submitted', () => {
    const signUpMock = vi.fn();
    render(<Home signUp={signUpMock} />);
    const signUpButton = screen.getByRole('button', { name: /sign up/i });
    const emailInput = screen.getByRole('textbox', { name: /email/i });
    const userInput = 'test@example.com';
    (emailInput as HTMLInputElement).value = userInput;
    signUpButton.click();
    expect(signUpMock).toHaveBeenCalledTimes(1);
    expect(signUpMock).toHaveBeenCalledWith(userInput);
  });
});
```