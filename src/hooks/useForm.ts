import { useState, useCallback } from 'react';
import { FormData } from '@/types';

const initialFormData: FormData = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export const useForm = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = useCallback((field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
  }, []);

  const handleSubmit = useCallback(async (onSubmit?: (data: FormData) => Promise<void>) => {
    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(formData);
      }
      resetForm();
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, resetForm]);

  return {
    formData,
    isSubmitting,
    updateField,
    resetForm,
    handleSubmit,
  };
};