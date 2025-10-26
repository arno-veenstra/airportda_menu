'use client';

import { useState } from 'react';
import Questionnaire from '@/components/Questionnaire';
import MenuDisplay from '@/components/MenuDisplay';
import { UserPreferences } from '@/types/menu';

export default function Home() {
  const [showMenu, setShowMenu] = useState(false);
  const [preferences, setPreferences] = useState<UserPreferences | undefined>();

  const handleQuestionnaireComplete = (prefs: UserPreferences) => {
    setPreferences(prefs);
    setShowMenu(true);
  };

  const handleSkipToMenu = () => {
    setPreferences(undefined);
    setShowMenu(true);
  };

  const handleBackToQuestionnaire = () => {
    setShowMenu(false);
    setPreferences(undefined);
  };

  return (
    <>
      {!showMenu ? (
        <Questionnaire
          onComplete={handleQuestionnaireComplete}
          onSkip={handleSkipToMenu}
        />
      ) : (
        <MenuDisplay
          initialPreferences={preferences}
          onBack={handleBackToQuestionnaire}
        />
      )}
    </>
  );
}
