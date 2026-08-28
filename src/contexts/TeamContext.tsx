import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface TeamContextData {
  teamId: string | null;
  createTeam: () => void;
  joinTeam: (id: string) => void;
  leaveTeam: () => void;
}

interface TeamProviderProps {
  children: ReactNode;
}

const TeamContext = createContext<TeamContextData>({} as TeamContextData);

export function TeamProvider({ children }: TeamProviderProps) {
  const [teamId, setTeamId] = useState<string | null>(() => {
    return localStorage.getItem('uaro_team_id');
  });

  const joinTeam = useCallback((id: string) => {
    const formattedId = id.trim().toUpperCase();
    if (formattedId) {
      localStorage.setItem('uaro_team_id', formattedId);
      setTeamId(formattedId);
    }
  }, []);

  const createTeam = useCallback(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const newTeamId = `UARO-${result}`;
    joinTeam(newTeamId);
  }, [joinTeam]);

  const leaveTeam = useCallback(() => {
    localStorage.removeItem('uaro_team_id');
    setTeamId(null);
  }, []);

  // Listen to shareable URL params on load (e.g. ?team=UARO-XXXX)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlTeamId = params.get('team');
    if (urlTeamId) {
      joinTeam(urlTeamId);
      // Clear URL params cleanly without reloading the page
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [joinTeam]);

  return (
    <TeamContext.Provider value={{ teamId, createTeam, joinTeam, leaveTeam }}>
      {children}
    </TeamContext.Provider>
  );
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeam must be used within a TeamProvider');
  }
  return context;
}
