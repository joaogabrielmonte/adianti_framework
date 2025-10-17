import React, { useState } from 'react';
import { contactInfo, sections } from '../../constants';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Icon from '../ui/Icon';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulário enviado! Em breve entraremos em contato.");
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <section id={sections.contato} className="py-20 bg-gray-900 text-white">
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
                <Icon name="Phone" size={24} className="text-green-400 mr-4" />
                <div>
                  <p className="text-gray-300">Telefone</p>
                  <p className="text-white font-semibold">{contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Icon name="Mail" size={24} className="text-green-400 mr-4" />
                <div>
                  <p className="text-gray-300">E-mail</p>
                  <p className="text-white font-semibold">{contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Icon name="MapPin" size={24} className="text-green-400 mr-4" />
                <div>
                  <p className="text-gray-300">Endereço</p>
                  <p className="text-white font-semibold">{contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Solicite um Orçamento</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="text"
                name="name"
                placeholder="Nome completo"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <Input
                type="email"
                name="email"
                placeholder="E-mail"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <Input
                type="tel"
                name="phone"
                placeholder="Telefone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
              <Textarea
                name="message"
                placeholder="Descreva suas necessidades"
                value={formData.message}
                onChange={handleInputChange}
                required
              />
              <Button
                type="submit"
                variant="primary"
                className="w-full"
              >
                Enviar Solicitação
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;