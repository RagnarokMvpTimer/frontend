import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react';
import dayjs from 'dayjs';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

import { db } from '@/lib/firebase';
import { useTeam } from './TeamContext';
import { getMvpRespawnTime, getServerData } from '../utils';
import {
  loadMvpsFromLocalStorage,
  saveActiveMvpsToLocalStorage,
} from '@/controllers/mvp';

interface MvpProviderProps {
  children: ReactNode;
}

interface MvpsContextData {
  activeMvps: IMvp[];
  allMvps: IMvp[];
  editingMvp: IMvp | undefined;
  isLoading: boolean;
  resetMvpTimer: (mvp: IMvp) => void;
  killMvp: (mvp: IMvp, time?: Date | null) => void;
  removeMvpByMap: (mvpID: number, deathMap: string) => void;
  setEditingMvp: (mvp: IMvp) => void;
  closeEditMvpModal: () => void;
  //clearActiveMvps: () => void;
}

export const MvpsContext = createContext({} as MvpsContextData);

export function MvpProvider({ children }: MvpProviderProps) {
  const { teamId } = useTeam();
  const [isLoading, setIsLoading] = useState(true);
  const [editingMvp, setEditingMvp] = useState<IMvp>();
  const [activeMvps, setActiveMvps] = useState<IMvp[]>([]);
  const [allMvps, setAllMvps] = useState<IMvp[]>([]);

  // Helper to handle both local state mutation and Firestore updates
  const updateActiveMvps = useCallback(async (newActiveMvps: IMvp[]) => {
    if (teamId) {
      try {
        const docRef = doc(db, 'teams', teamId);
        const dataToSave = newActiveMvps.map((mvp) => ({
          id: mvp.id,
          deathMap: mvp.deathMap,
          deathTime: mvp.deathTime ? mvp.deathTime.toISOString() : new Date().toISOString(),
          deathPosition: mvp.deathPosition || null,
        }));
        await setDoc(docRef, { activeMvps: dataToSave });
      } catch (error) {
        console.error("Failed to save active MVPs to Firestore", error);
      }
    } else {
      setActiveMvps(newActiveMvps);
    }
  }, [teamId]);

  const resetMvpTimer = useCallback((mvp: IMvp) => {
    const updatedMvp = { ...mvp, deathTime: new Date() };
    const nextState = activeMvps.map((m) => (m.deathMap === mvp.deathMap ? updatedMvp : m));
    updateActiveMvps(nextState);
  }, [activeMvps, updateActiveMvps]);

  const removeMvpByMap = useCallback((mvpID: number, deathMap: string) => {
    const nextState = activeMvps.filter((m) => mvpID !== m.id || m.deathMap !== deathMap);
    updateActiveMvps(nextState);
  }, [activeMvps, updateActiveMvps]);

  const killMvp = useCallback((mvp: IMvp, deathTime = new Date()) => {
    const killedMvp = {
      ...mvp,
      deathTime,
    };

    const nextState = [...activeMvps, killedMvp].sort((a: IMvp, b: IMvp) => {
      const bothHaveDeathTime = a.deathTime && b.deathTime;
      if (!bothHaveDeathTime) {
        return 0;
      }
      return dayjs(a.deathTime)
        .add(getMvpRespawnTime(a), 'ms')
        .diff(dayjs(b.deathTime).add(getMvpRespawnTime(b), 'ms'));
    });

    updateActiveMvps(nextState);
  }, [activeMvps, updateActiveMvps]);

  const closeEditMvpModal = useCallback(() => setEditingMvp(undefined), []);

  // Listen to Active Mvps (Local Storage or Firestore depending on teamId)
  useEffect(() => {
    if (!teamId) {
      // SOLO MODE: Load from local storage
      async function loadActiveMvps() {
        setIsLoading(true);
        const savedActiveMvps = await loadMvpsFromLocalStorage();
        setActiveMvps(savedActiveMvps || []);
        setIsLoading(false);
      }
      loadActiveMvps();
      return;
    }

    // TEAM SYNC MODE: Subscribe to Firestore Room
    setIsLoading(true);
    const docRef = doc(db, 'teams', teamId);
    
    const unsubscribe = onSnapshot(docRef, async (docSnap) => {
      try {
        const originalServerData = await getServerData();
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          const firestoreMvps = data.activeMvps || [];
          
          const mappedMvps = firestoreMvps.map((mvp: any) => {
            const baseMvp = originalServerData.find((m) => m.id === mvp.id);
            return {
              ...baseMvp,
              deathMap: mvp.deathMap,
              deathPosition: mvp.deathPosition || null,
              deathTime: mvp.deathTime ? new Date(mvp.deathTime) : new Date(),
            } as IMvp;
          }).filter((m: IMvp) => m.id !== undefined); // Remove unmapped elements
          
          setActiveMvps(mappedMvps);
        } else {
          // Initialize empty document in Firestore if it doesn't exist yet
          await setDoc(docRef, { activeMvps: [] });
          setActiveMvps([]);
        }
      } catch (error) {
        console.error("Error mapping Firestore doc changes", error);
      } finally {
        setIsLoading(false);
      }
    }, (error) => {
      console.error("Firestore subscription error", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [teamId]);

  // Handle allMvps filtration & local storage sync when in Solo mode
  useEffect(() => {
    if (isLoading) return;

    async function filterAllMvps() {
      const originalServerData = await getServerData();
      const activeSpawns = activeMvps.map((m) => m.deathMap);
      const activeIds = activeMvps.map((m) => m.id);

      const filteredAllMvps = originalServerData
        .map((mvp) => {
          const isActive = activeIds.includes(mvp.id);
          if (!isActive) return mvp;

          return {
            ...mvp,
            spawn: mvp.spawn.filter(
              (spawn) => !activeSpawns.includes(spawn.mapname)
            ),
          };
        })
        .filter((mvp) => mvp.spawn.length > 0);

      setAllMvps(filteredAllMvps);
    }

    filterAllMvps();

    if (!teamId) {
      saveActiveMvpsToLocalStorage(activeMvps);
    }
  }, [isLoading, activeMvps, teamId]);

  return (
    <MvpsContext.Provider
      value={{
        activeMvps,
        allMvps,
        editingMvp,
        resetMvpTimer,
        killMvp,
        removeMvpByMap,
        setEditingMvp,
        closeEditMvpModal,
        isLoading,
      }}
    >
      {children}
    </MvpsContext.Provider>
  );
}

export function useMvpsContext() {
  const context = useContext(MvpsContext);
  if (!context) {
    throw new Error('useMvpsContext must be used within a MvpProvider');
  }
  return context;
}
