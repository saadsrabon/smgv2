import { useState, useEffect } from 'react';
import { useCmsSection, useHomepageContent } from '@/lib/cms/useHomepageContent';

/** Opens the founder message once per browser session, if enabled in the CMS. */
export const useFounderModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);
  const modal = useCmsSection('founder_modal');
  const { isFetched } = useHomepageContent();

  const enabled = modal.enabled !== false;
  const delaySeconds = Number(modal.delaySeconds);
  const delayMs = Number.isFinite(delaySeconds) && delaySeconds >= 0 ? delaySeconds * 1000 : 10000;

  useEffect(() => {
    // Wait for CMS settings so a disabled popup never flashes from the defaults.
    if (!isFetched || !enabled) return;
    if (sessionStorage.getItem('founderModalShown')) return;

    const timer = setTimeout(() => {
      setIsModalOpen(true);
      setHasShownModal(true);
      sessionStorage.setItem('founderModalShown', 'true');
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isFetched, enabled, delayMs]);

  return {
    isModalOpen,
    openModal: () => setIsModalOpen(true),
    closeModal: () => setIsModalOpen(false),
    hasShownModal,
  };
};
