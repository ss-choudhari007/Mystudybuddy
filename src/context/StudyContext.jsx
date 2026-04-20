import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useAuth } from './AuthContext';

const StudyContext = createContext();

export function useStudy() {
  return useContext(StudyContext);
}

export function StudyProvider({ children }) {
  const { currentUser } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [activeTask, setActiveTask] = useState(null);

  // Load from local storage for demo persistence
  useEffect(() => {
    if (currentUser) {
      const stored = localStorage.getItem(`sessions_${currentUser.uid}`);
      if (stored) {
        setSessions(JSON.parse(stored));
      }
    } else {
      setSessions([]);
    }
  }, [currentUser]);

  const addSession = (session) => {
    const newSession = {
      ...session,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    const updatedSessions = [...sessions, newSession];
    setSessions(updatedSessions);
    
    if (currentUser) {
      localStorage.setItem(`sessions_${currentUser.uid}`, JSON.stringify(updatedSessions));
    }
  };

  const clearSessions = () => {
    setSessions([]);
    if (currentUser) {
      localStorage.removeItem(`sessions_${currentUser.uid}`);
    }
  };

  // Memoize daily stats to avoid recalculating on every render
  const dailyStats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todaySessions = sessions.filter(s => s.timestamp.startsWith(today));
    
    const totalDuration = todaySessions.reduce((acc, curr) => acc + curr.duration, 0); // in seconds
    const completedTasks = todaySessions.length;

    return { totalDuration, completedTasks };
  }, [sessions]);

  const value = {
    sessions,
    addSession,
    clearSessions,
    activeTask,
    setActiveTask,
    dailyStats
  };

  return (
    <StudyContext.Provider value={value}>
      {children}
    </StudyContext.Provider>
  );
}
