import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useStudy } from '../../context/StudyContext';
import { Play, Pause, Square, BookOpen } from 'lucide-react';
import Button from '../common/Button';

export default function Timer() {
  const { addSession, activeTask, setActiveTask } = useStudy();
  
  const [time, setTime] = useState(0); // in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [currentSubject, setCurrentSubject] = useState('');
  
  const timerRef = useRef(null);

  // Advanced React: useCallback to prevent unnecessary re-renders of the interval handler
  const tick = useCallback(() => {
    setTime((prevTime) => prevTime + 1);
  }, []);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(tick, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, tick]);

  const toggleTimer = () => {
    if (!isRunning && !activeTask && currentSubject) {
      setActiveTask(currentSubject);
    }
    setIsRunning(!isRunning);
  };

  const stopTimer = () => {
    setIsRunning(false);
    clearInterval(timerRef.current);
    
    // Removed 1-minute minimum so testing and analytics work immediately
    if (time > 0) {
      addSession({
        subject: activeTask || currentSubject || 'General Study',
        duration: time, // seconds
      });
    }
    
    setTime(0);
    setActiveTask(null);
    setCurrentSubject('');
  };

  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-surface rounded-2xl p-8 border border-slate-700/50 shadow-xl flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <BookOpen size={20} className="text-primary" />
          Active Session
        </h3>
        
        {isRunning && (
          <div className="flex items-center gap-2 text-success animate-pulse">
            <span className="w-2 h-2 rounded-full bg-success"></span>
            <span className="text-sm font-medium">Recording</span>
          </div>
        )}
      </div>

      <div className="text-7xl font-bold font-mono tracking-tighter mb-8 text-white drop-shadow-md">
        {formatTime(time)}
      </div>

      <div className="w-full max-w-xs space-y-4">
        {!isRunning && time === 0 && (
          <input
            type="text"
            placeholder="What are you studying?"
            value={currentSubject}
            onChange={(e) => setCurrentSubject(e.target.value)}
            className="w-full bg-background border border-slate-700 rounded-lg px-4 py-2 text-text text-center focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        )}
        
        <div className="flex gap-3 justify-center">
          <Button 
            onClick={toggleTimer} 
            variant={isRunning ? 'secondary' : 'primary'}
            className="flex-1"
          >
            {isRunning ? (
              <><Pause size={18} className="mr-2" /> Pause</>
            ) : (
              <><Play size={18} className="mr-2" /> Start</>
            )}
          </Button>
          
          {(time > 0 || isRunning) && (
            <Button onClick={stopTimer} variant="danger" className="flex-1">
              <Square size={18} className="mr-2" /> Stop & Save
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
