import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  handleFirestoreError,
} from './firebase';
import { DEFAULT_SITE_SETTINGS } from './defaults';
import type {
  FacultyMember,
  GalleryItem,
  NewsEvent,
  SiteSettings,
} from './types';

interface DataContextValue {
  settings: SiteSettings;
  newsEvents: NewsEvent[];
  galleryItems: GalleryItem[];
  faculty: FacultyMember[];
  loadingPublic: boolean;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminCheckDone: boolean;
  authError: string | null;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshPublicData: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [newsEvents, setNewsEvents] = useState<NewsEvent[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [loadingPublic, setLoadingPublic] = useState(true);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCheckDone, setAdminCheckDone] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshPublicData = useCallback(async () => {
    setLoadingPublic(true);
    try {
      const settingsSnap = await getDoc(doc(db, 'siteSettings', 'public'));
      if (settingsSnap.exists()) {
        const data = settingsSnap.data() as Partial<SiteSettings>;
        setSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...data,
        });
      }
    } catch {
      // Fall back to default placeholders if settings doc is unreachable
    }

    try {
      const newsQuery = query(
        collection(db, 'newsEvents'),
        where('published', '==', true),
        limit(50)
      );
      const newsSnap = await getDocs(newsQuery);
      const items: NewsEvent[] = newsSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<NewsEvent, 'id'>),
      }));
      items.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      setNewsEvents(items);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'newsEvents');
      } catch {
        // Keep empty list gracefully on public page if rules reject temporarily
      }
    }

    try {
      const gallerySnap = await getDocs(
        query(collection(db, 'galleryItems'), limit(50))
      );
      const items: GalleryItem[] = gallerySnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<GalleryItem, 'id'>),
      }));
      items.sort(
        (a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0)
      );
      setGalleryItems(items);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'galleryItems');
      } catch {
        // Graceful fallback
      }
    }

    try {
      const facultySnap = await getDocs(
        query(collection(db, 'faculty'), limit(50))
      );
      const members: FacultyMember[] = facultySnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<FacultyMember, 'id'>),
      }));
      members.sort(
        (a, b) =>
          (a.displayOrder ?? 100) - (b.displayOrder ?? 100) ||
          a.name.localeCompare(b.name)
      );
      setFaculty(members);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'faculty');
      } catch {
        // Graceful fallback
      }
    }

    setLoadingPublic(false);
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      setAdminCheckDone(false);

      if (!currentUser) {
        setIsAdmin(false);
        setAdminCheckDone(true);
        return;
      }

      if (
        currentUser.emailVerified &&
        currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL
      ) {
        setIsAdmin(true);
        setAdminCheckDone(true);
        return;
      }

      if (currentUser.emailVerified) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
          setIsAdmin(adminDoc.exists());
        } catch {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setAdminCheckDone(true);
    });

    return unsubscribe;
  }, []);

  const signInAdmin = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to complete sign-in.';
      setAuthError(message);
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  return (
    <DataContext.Provider
      value={{
        settings,
        newsEvents,
        galleryItems,
        faculty,
        loadingPublic,
        user,
        authReady,
        isAdmin,
        adminCheckDone,
        authError,
        signInAdmin,
        signOutAdmin,
        refreshPublicData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
