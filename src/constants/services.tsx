import { Service } from '@/types';
import {
  Recycle,
  Truck,
  Shield,
  Leaf,
  Building2,
  FileText,
  Users,
} from 'lucide-react';

export const services: Service[] = [
  {
    icon: <Recycle className="w-8 h-8" />,
    title: "Coleta de Resíduos Sólidos",
    description: `Coletar o lixo significa recolher o lixo acondicionado por quem o produz para encaminhá-lo, mediante transporte adequado, a uma estação de transferência, tratamento ou disposição final. O objetivo é evitar a proliferação de vetores causadores de doenças, como ratos, baratas e moscas.`,
    features: [
      "Domiciliares",
      "Containerizada",
      "Comerciais",
      "Públicos",
      "Podas de árvores",
      "Porta a porta",
      "Volumosos",
      "Construção civil",
      "Seletiva",
      "Hospitalar",
    ],
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: "Varrição de Vias",
    description: `Varrição ou varredura é a principal atividade de limpeza de logradouros públicos. Inclui remoção de areia, folhas, papéis, pontas de cigarro, dependendo da arborização, trânsito de veículos, estado do calçamento e circulação de pedestres.`,
    features: [
      "Limpeza urbana",
      "Prevenção de acúmulo de lixo",
      "Segurança e higiene pública",
    ],
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Capinação e Pintura de Meio Fio",
    description: `Atividade essencial em ruas, passeios sem asfalto e margens de rios e canais. Realizamos capinação manual e pintura de meio-fio, garantindo limpeza e manutenção das vias.`,
    features: [
      "Capinação manual",
      "Pintura de meio-fio",
      "Limpeza de áreas externas",
    ],
  },
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "Limpeza de Feiras e Praias",
    description: `Após o término das feiras, a retirada do lixo deve ser rápida para desobstruir o trânsito e evitar fermentação da matéria orgânica. A limpeza de praias pode ser manual ou mecânica, removendo resíduos de banhistas e detritos trazidos pela maré.`,
    features: [
      "Feiras livres",
      "Praias",
      "Horários programados",
      "Equipamentos manuais e mecânicos",
    ],
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Unidade de Transferência de Resíduos",
    description: `Unidade específica para descarrego temporário de resíduos, com desnível entre pavimentos, permitindo que caminhões façam a descarga diretamente em veículos de transferência.`,
    features: [
      "Descarrego eficiente",
      "Redução de transporte direto",
      "Organização logística",
    ],
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Operação de Aterro Sanitário",
    description: `Gerenciamento completo do aterro sanitário, incluindo projeto, remediação, construção e operação, garantindo destinação ambientalmente correta dos resíduos.`,
    features: ["Projeto", "Remediação", "Construção e Operação"],
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Projeto de Educação Ambiental",
    description: `Trabalho de envolvimento, aprendizagem e mudança de comportamento da população através de cursos, debates e participação de profissionais experientes.`,
    features: [
      "Cursos educativos",
      "Debates",
      "Engajamento comunitário",
      "Mudança de comportamento",
    ],
  },
];