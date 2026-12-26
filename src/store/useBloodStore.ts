import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { buildInitialRequests, INITIAL_DONORS } from '../data/mysuruData';
import type {
  BloodGroup,
  BloodRequest,
  Donor,
  Language,
  PageId,
  RequestStatus,
  TalukId,
  UrgencyLevel,
} from '../types/blood';

interface BloodStoreState {
  currentPage: PageId;
  language: Language;
  darkMode: boolean;
  sosModalOpen: boolean;

  // Filters synced across Home -> Find Donors
  searchBloodGroup: BloodGroup | 'ALL';
  searchTaluk: TalukId | 'ALL';

  donors: Donor[];
  requests: BloodRequest[];
  unlockedDonorIds: string[]; // Donors whose contact was revealed after acceptance
  unlockedRequestIds: string[]; // Requests where current user accepted to help
  unitsCoordinatedBase: number;

  // Navigation & UI
  setPage: (page: PageId) => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  toggleDarkMode: () => void;
  setSosModalOpen: (open: boolean) => void;
  setSearchFilters: (bloodGroup: BloodGroup | 'ALL', taluk: TalukId | 'ALL') => void;

  // Domain actions
  registerDonor: (
    donor: Omit<Donor, 'id' | 'verified' | 'donationsCount' | 'acceptedRequestIds' | 'createdAt'>
  ) => Donor;
  createRequest: (input: {
    patientName: string;
    bloodGroup: BloodGroup;
    unitsNeeded: number;
    taluk: TalukId;
    hospital: string;
    pincode: string;
    urgency: UrgencyLevel;
    contactName: string;
    phone: string;
    notes: string;
    hoursValid?: number;
  }) => BloodRequest;

  // Acceptance & Phone Unmasking
  acceptEmergencyRequest: (requestId: string, donorName: string, donorPhone: string) => void;
  requestDonorAcceptance: (donorId: string) => void;

  // Admin actions
  toggleDonorVerified: (donorId: string) => void;
  updateRequestStatus: (requestId: string, status: RequestStatus) => void;
  deleteDonor: (donorId: string) => void;
  resetDemoData: () => void;
}

export const useBloodStore = create<BloodStoreState>()(
  persist(
    (set, get) => ({
      currentPage: 'home',
      language: 'en',
      darkMode: false,
      sosModalOpen: false,

      searchBloodGroup: 'ALL',
      searchTaluk: 'ALL',

      donors: INITIAL_DONORS,
      requests: buildInitialRequests(),
      unlockedDonorIds: [],
      unlockedRequestIds: [],
      unitsCoordinatedBase: 418,

      setPage: (page) => {
        set({ currentPage: page });
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },

      setLanguage: (language) => set({ language }),
      toggleLanguage: () => set((s) => ({ language: s.language === 'en' ? 'kn' : 'en' })),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setSosModalOpen: (sosModalOpen) => set({ sosModalOpen }),

      setSearchFilters: (searchBloodGroup, searchTaluk) =>
        set({ searchBloodGroup, searchTaluk }),

      registerDonor: (input) => {
        const newDonor: Donor = {
          ...input,
          id: `dnr-${Date.now().toString().slice(-5)}`,
          verified: false, // Admin reviews and verifies
          donationsCount: input.lastDonationDate ? 1 : 0,
          acceptedRequestIds: [],
          createdAt: new Date().toISOString().split('T')[0],
        };
        set((state) => ({
          donors: [newDonor, ...state.donors],
        }));
        return newDonor;
      },

      createRequest: (input) => {
        const hours =
          input.hoursValid ??
          (input.urgency === 'critical' ? 3 : input.urgency === 'urgent' ? 8 : 24);
        const now = Date.now();
        const newReq: BloodRequest = {
          id: `sos-${now.toString().slice(-5)}`,
          patientName: input.patientName,
          bloodGroup: input.bloodGroup,
          unitsNeeded: input.unitsNeeded,
          unitsFulfilled: 0,
          taluk: input.taluk,
          hospital: input.hospital,
          pincode: input.pincode,
          urgency: input.urgency,
          contactName: input.contactName,
          phone: input.phone,
          notes: input.notes,
          createdAt: new Date(now).toISOString(),
          expiresAt: new Date(now + hours * 60 * 60 * 1000).toISOString(),
          status: 'active',
        };
        set((state) => ({
          requests: [newReq, ...state.requests],
        }));
        return newReq;
      },

      acceptEmergencyRequest: (requestId, donorName, donorPhone) => {
        const alreadyUnlocked = get().unlockedRequestIds.includes(requestId);
        set((state) => ({
          unlockedRequestIds: alreadyUnlocked
            ? state.unlockedRequestIds
            : [...state.unlockedRequestIds, requestId],
          requests: state.requests.map((req) => {
            if (req.id !== requestId) return req;
            const nextFulfilled = Math.min(req.unitsNeeded, req.unitsFulfilled + 1);
            return {
              ...req,
              unitsFulfilled: nextFulfilled,
              status: nextFulfilled >= req.unitsNeeded ? 'accepted' : 'active',
              acceptedByDonorName: donorName,
              acceptedByDonorPhone: donorPhone,
            };
          }),
        }));
      },

      requestDonorAcceptance: (donorId) => {
        set((state) => ({
          unlockedDonorIds: state.unlockedDonorIds.includes(donorId)
            ? state.unlockedDonorIds
            : [...state.unlockedDonorIds, donorId],
        }));
      },

      toggleDonorVerified: (donorId) => {
        set((state) => ({
          donors: state.donors.map((d) =>
            d.id === donorId ? { ...d, verified: !d.verified } : d
          ),
        }));
      },

      updateRequestStatus: (requestId, status) => {
        set((state) => ({
          requests: state.requests.map((r) =>
            r.id === requestId
              ? {
                  ...r,
                  status,
                  unitsFulfilled: status === 'fulfilled' ? r.unitsNeeded : r.unitsFulfilled,
                }
              : r
          ),
          unitsCoordinatedBase:
            status === 'fulfilled' ? state.unitsCoordinatedBase + 1 : state.unitsCoordinatedBase,
        }));
      },

      deleteDonor: (donorId) => {
        set((state) => ({
          donors: state.donors.filter((d) => d.id !== donorId),
        }));
      },

      resetDemoData: () => {
        set({
          donors: INITIAL_DONORS,
          requests: buildInitialRequests(),
          unlockedDonorIds: [],
          unlockedRequestIds: [],
          unitsCoordinatedBase: 418,
        });
      },
    }),
    {
      name: 'bloodconnect-mysuru-v2',
      partialize: (state) => ({
        language: state.language,
        darkMode: state.darkMode,
        donors: state.donors,
        requests: state.requests,
        unlockedDonorIds: state.unlockedDonorIds,
        unlockedRequestIds: state.unlockedRequestIds,
        unitsCoordinatedBase: state.unitsCoordinatedBase,
      }),
    }
  )
);
