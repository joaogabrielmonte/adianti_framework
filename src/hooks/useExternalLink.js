/**
 * Hook para abrir links externos
 * @param {string} url - URL para abrir
 * @returns {Function} Função para abrir o link
 */
export const useExternalLink = (url) => {
  const openLink = () => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return openLink;
};

/**
 * Hook para gerenciar múltiplos links externos
 * @param {Object} links - Objeto com os links
 * @returns {Object} Objeto com funções para abrir cada link
 */
export const useExternalLinks = (links) => {
  const openVagas = useExternalLink(links?.vagas);
  const openSistema = useExternalLink(links?.sistema);
  const openEmail = useExternalLink(links?.desenvolvimento);

  return {
    openVagas,
    openSistema,
    openEmail,
  };
};