import { useCallback, useEffect, useState } from 'react';

const ICE_CARD_STORAGE_KEY = 'levelup-ice-card';

export interface IceContact {
  name: string;
  relation: string;
  phone: string;
}

export interface IceCardData {
  fullName: string;
  bloodGroup: string;
  allergies: string;
  medications: string;
  contact1: IceContact;
  contact2: IceContact;
  healthPolicyNumber: string;
  vehicleRegAndPolicy: string;
  doctorNameAndPhone: string;
  updatedAt: number | null;
}

const EMPTY_ICE_CARD: IceCardData = {
  fullName: '',
  bloodGroup: '',
  allergies: '',
  medications: '',
  contact1: { name: '', relation: '', phone: '' },
  contact2: { name: '', relation: '', phone: '' },
  healthPolicyNumber: '',
  vehicleRegAndPolicy: '',
  doctorNameAndPhone: '',
  updatedAt: null,
};

function readStoredIceCard(): IceCardData {
  if (typeof window === 'undefined') return EMPTY_ICE_CARD;
  try {
    const raw = window.localStorage.getItem(ICE_CARD_STORAGE_KEY);
    if (!raw) return EMPTY_ICE_CARD;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return {
        ...EMPTY_ICE_CARD,
        ...parsed,
        contact1: { ...EMPTY_ICE_CARD.contact1, ...(parsed.contact1 ?? {}) },
        contact2: { ...EMPTY_ICE_CARD.contact2, ...(parsed.contact2 ?? {}) },
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return EMPTY_ICE_CARD;
}

export function maskSensitiveValue(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '—';
  if (trimmed.length <= 4) return '••••';
  return `${'•'.repeat(Math.min(8, trimmed.length - 4))} ${trimmed.slice(-4)}`;
}

export function useIceCard() {
  const [iceCard, setIceCard] = useState<IceCardData>(readStoredIceCard);
  const [isMasked, setIsMasked] = useState<boolean>(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(ICE_CARD_STORAGE_KEY, JSON.stringify(iceCard));
    } catch {
      // Ignore storage write errors
    }
  }, [iceCard]);

  const updateIceCard = useCallback((updater: (prev: IceCardData) => IceCardData) => {
    setIceCard((prev) => ({
      ...updater(prev),
      updatedAt: Date.now(),
    }));
  }, []);

  const clearIceCard = useCallback(() => {
    setIceCard(EMPTY_ICE_CARD);
  }, []);

  const toggleMask = useCallback(() => {
    setIsMasked((prev) => !prev);
  }, []);

  return {
    iceCard,
    isMasked,
    toggleMask,
    updateIceCard,
    clearIceCard,
  };
}
