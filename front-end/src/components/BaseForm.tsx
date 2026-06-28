import { ReactNode, FormEvent } from 'react';

interface BaseFormProps {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onReset?: () => void;
  children: ReactNode;
}

export default function BaseForm({ onSubmit, onReset, children }: BaseFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(e);
  };

  const handleReset = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onReset?.();
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      {children}
    </form>
  );
}
