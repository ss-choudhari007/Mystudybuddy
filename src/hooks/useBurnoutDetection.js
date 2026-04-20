import { useMemo } from 'react';
import { useStudy } from '../context/StudyContext';

// Burnout thresholds
const MAX_CONTINUOUS_STUDY_MINUTES = 120; // 2 hours
const LATE_NIGHT_HOUR_START = 2; // 2 AM
const LATE_NIGHT_HOUR_END = 5; // 5 AM

export function useBurnoutDetection() {
  const { sessions } = useStudy();

  const burnoutStatus = useMemo(() => {
    if (!sessions || sessions.length === 0) {
      return { isBurnoutRisk: false, messages: [], riskLevel: 'low' };
    }

    const messages = [];
    let riskScore = 0;

    // Get today's sessions, sorted by time
    const today = new Date().toISOString().split('T')[0];
    const todaySessions = sessions
      .filter(s => s.timestamp.startsWith(today))
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    if (todaySessions.length === 0) return { isBurnoutRisk: false, messages, riskLevel: 'low' };

    // 1. Check for continuous study without breaks
    let continuousStudySeconds = 0;
    
    for (let i = 0; i < todaySessions.length; i++) {
      continuousStudySeconds += todaySessions[i].duration;
      
      // If there's a next session, check the gap
      if (i < todaySessions.length - 1) {
        const currentEnd = new Date(new Date(todaySessions[i].timestamp).getTime() + todaySessions[i].duration * 1000);
        const nextStart = new Date(todaySessions[i+1].timestamp);
        const gapMinutes = (nextStart - currentEnd) / (1000 * 60);

        if (gapMinutes > 15) {
          // A break longer than 15 minutes resets continuous study
          continuousStudySeconds = 0;
        }
      }
    }

    const continuousMinutes = continuousStudySeconds / 60;
    if (continuousMinutes > MAX_CONTINUOUS_STUDY_MINUTES) {
      messages.push(`You've been studying for over ${Math.round(continuousMinutes)} minutes straight without a proper break. Cognitive decline is imminent!`);
      riskScore += 2;
    } else if (continuousMinutes > 90) {
      messages.push("You're approaching 90 minutes of continuous study. Consider a 10-minute break soon.");
      riskScore += 1;
    }

    // 2. Check for late-night studying (irregular hours)
    const lastSessionDate = new Date(todaySessions[todaySessions.length - 1].timestamp);
    const hourOfDay = lastSessionDate.getHours();
    
    if (hourOfDay >= LATE_NIGHT_HOUR_START && hourOfDay <= LATE_NIGHT_HOUR_END) {
      messages.push("Studying past 2 AM severely impacts memory consolidation. Prioritize sleep!");
      riskScore += 2;
    }

    // Determine risk level
    let riskLevel = 'low';
    if (riskScore >= 3) riskLevel = 'high';
    else if (riskScore > 0) riskLevel = 'medium';

    return {
      isBurnoutRisk: riskScore > 0,
      messages,
      riskLevel
    };
  }, [sessions]);

  return burnoutStatus;
}
