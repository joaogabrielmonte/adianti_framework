import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { contactInfo } from '@/constants/contact';
import { useForm } from '@/hooks/useForm';

export const ContactSection: React.FC = () => {
  const { formData, updateField, handleSubmit, isSubmitting } = useForm();

  const onSubmit = async () => {
    alert('Formulário enviado! Em breve entraremos em contato.');
  };

  return (
    <section id="contato" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Entre em <span style={{ color: "#c3cd86" }}>Contato</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Pronto para implementar soluções sustentáveis na sua empresa?
            Nossa equipe está à disposição para ajudar você.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-8">
              Informações de Contato
            </h3>
            <div className="space-y-6">
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-green-400 mr-4" />
                <div>
                  <p className="text-gray-300">Telefone</p>
                  <p className="text-white font-semibold">{contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-6 h-6 text-green-400 mr-4" />
                <div>
                  <p className="text-gray-300">E-mail</p>
                  <p className="text-white font-semibold">{contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-center">
                <MapPin className="w-6 h-6 text-green-400 mr-4" />
                <div>
                  <p className="text-gray-300">Endereço</p>
                  <p className="text-white font-semibold">{contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Solicite um Orçamento</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(onSubmit);
              }}
              className="space-y-4"
            >
              <Input
                type="text"
                placeholder="Nome completo"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                required
              />
              <Input
                type="email"
                placeholder="E-mail"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                required
              />
              <Input
                type="tel"
                placeholder="Telefone"
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                required
              />
              <Textarea
                placeholder="Descreva suas necessidades"
                rows={4}
                value={formData.message}
                onChange={(e) => updateField('message', e.target.value)}
                required
              />
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Solicitação'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};