import { useState } from 'react';
import ValentinePrompt from './components/ValentinePrompt';
import ValentineSuccess from './components/ValentineSuccess';

export default function App() {
  const [hasAccepted, setHasAccepted] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="w-full max-w-2xl">
        {!hasAccepted ? (
          <ValentinePrompt onAccept={() => setHasAccepted(true)} />
        ) : (
          <ValentineSuccess />
        )}
      </div>
    </div>
  );
}
