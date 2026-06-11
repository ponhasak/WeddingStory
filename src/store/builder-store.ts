import { create } from "zustand";
import type {
  WeddingSite,
  BuilderSection,
  DevicePreview,
  SiteGallery,
  SiteEvent,
  SiteMusic,
  SiteQRCode,
} from "@/types";

interface BuilderState {
  siteData: WeddingSite | null;
  activeSection: BuilderSection;
  devicePreview: DevicePreview;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  isPublishing: boolean;
  setSiteData: (data: WeddingSite) => void;
  updateSiteData: (data: Partial<WeddingSite>) => void;
  setActiveSection: (section: BuilderSection) => void;
  setDevicePreview: (device: DevicePreview) => void;
  setSaving: (saving: boolean) => void;
  setPublishing: (publishing: boolean) => void;
  setHasUnsavedChanges: (hasChanges: boolean) => void;
  addGalleryPhoto: (photo: SiteGallery) => void;
  removeGalleryPhoto: (id: string) => void;
  reorderGallery: (photos: SiteGallery[]) => void;
  addEvent: (event: SiteEvent) => void;
  updateEvent: (id: string, data: Partial<SiteEvent>) => void;
  removeEvent: (id: string) => void;
  setMusic: (music: SiteMusic) => void;
  removeMusic: (id: string) => void;
  addQRCode: (qr: SiteQRCode) => void;
  removeQRCode: (id: string) => void;
  reset: () => void;
}

const initialState = {
  siteData: null,
  activeSection: "couple" as BuilderSection,
  devicePreview: "desktop" as DevicePreview,
  isSaving: false,
  hasUnsavedChanges: false,
  isPublishing: false,
};

export const useBuilderStore = create<BuilderState>((set, get) => ({
  ...initialState,

  setSiteData: (data) => set({ siteData: data, hasUnsavedChanges: false }),

  updateSiteData: (data) =>
    set((state) => ({
      siteData: state.siteData ? { ...state.siteData, ...data } : null,
      hasUnsavedChanges: true,
    })),

  setActiveSection: (section) => set({ activeSection: section }),

  setDevicePreview: (device) => set({ devicePreview: device }),

  setSaving: (saving) => set({ isSaving: saving }),

  setPublishing: (publishing) => set({ isPublishing: publishing }),

  setHasUnsavedChanges: (hasChanges) => set({ hasUnsavedChanges: hasChanges }),

  addGalleryPhoto: (photo) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            gallery: [...(state.siteData.gallery || []), photo],
          }
        : null,
      hasUnsavedChanges: true,
    })),

  removeGalleryPhoto: (id) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            gallery: (state.siteData.gallery || []).filter((p) => p.id !== id),
          }
        : null,
      hasUnsavedChanges: true,
    })),

  reorderGallery: (photos) =>
    set((state) => ({
      siteData: state.siteData
        ? { ...state.siteData, gallery: photos }
        : null,
      hasUnsavedChanges: true,
    })),

  addEvent: (event) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            events: [...(state.siteData.events || []), event],
          }
        : null,
      hasUnsavedChanges: true,
    })),

  updateEvent: (id, data) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            events: (state.siteData.events || []).map((e) =>
              e.id === id ? { ...e, ...data } : e
            ),
          }
        : null,
      hasUnsavedChanges: true,
    })),

  removeEvent: (id) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            events: (state.siteData.events || []).filter((e) => e.id !== id),
          }
        : null,
      hasUnsavedChanges: true,
    })),

  setMusic: (music) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            music: [
              ...(state.siteData.music || []).map((m) => ({
                ...m,
                is_active: false,
              })),
              music,
            ],
          }
        : null,
      hasUnsavedChanges: true,
    })),

  removeMusic: (id) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            music: (state.siteData.music || []).filter((m) => m.id !== id),
          }
        : null,
      hasUnsavedChanges: true,
    })),

  addQRCode: (qr) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            qr_codes: [...(state.siteData.qr_codes || []), qr],
          }
        : null,
      hasUnsavedChanges: true,
    })),

  removeQRCode: (id) =>
    set((state) => ({
      siteData: state.siteData
        ? {
            ...state.siteData,
            qr_codes: (state.siteData.qr_codes || []).filter(
              (q) => q.id !== id
            ),
          }
        : null,
      hasUnsavedChanges: true,
    })),

  reset: () => set(initialState),
}));
