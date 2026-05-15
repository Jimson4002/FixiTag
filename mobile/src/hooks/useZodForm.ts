import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { FieldValues, UseFormProps, Resolver } from 'react-hook-form';
import type { ZodSchema } from 'zod';

export function useZodForm<T extends FieldValues>(
  schema: ZodSchema<T>,
  options?: Omit<UseFormProps<T>, 'resolver'>
) {
  return useForm<T>({
    resolver: zodResolver(schema) as unknown as Resolver<T>,
    ...options,
  });
}
