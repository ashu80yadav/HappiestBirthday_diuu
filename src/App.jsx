import { HashRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home/Home";
import Reasons24 from "./pages/Reasons24/Reasons24";
import PreviousMemories from "./pages/PreviousMemories/PreviousMemories";
import BondTimeline from "./pages/BondTimeline/BondTimeline";
import Letters from "./pages/Letters/Letters";
import EmotionalSupport from "./pages/EmotionalSupport/EmotionalSupport";
import OpenWhen from "./pages/OpenWhen/OpenWhen";
import HappinessKit from "./pages/HappinessKit/HappinessKit";
import WhenBroken from "./pages/WhenBroken/WhenBroken";
import SecretMessages from "./pages/SecretMessages/SecretMessages";
import Finale from "./pages/Finale/Finale";
import Unlock from "./pages/Unlock/Unlock";

function App() {

  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return (
      <Unlock
        onUnlock={() => {
          setUnlocked(true);
        }}
      />
    );
  }

  return (
    <HashRouter>
  <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/bond-timeline"
          element={<BondTimeline />}
        />

        <Route
          path="/24-reasons"
          element={<Reasons24 />}
        />

        <Route
          path="/letters"
          element={<Letters />}
        />

        <Route
          path="/previous-memories"
          element={<PreviousMemories />}
        />

        <Route
          path="/emotional-support"
          element={<EmotionalSupport />}
        />

        <Route
          path="/open-when"
          element={<OpenWhen />}
        />

        <Route
          path="/happiness-kit"
          element={<HappinessKit />}
        />

        <Route
          path="/when-broken"
          element={<WhenBroken />}
        />

        <Route
          path="/secret-messages"
          element={<SecretMessages />}
        />

        <Route
          path="/finale"
          element={<Finale />}
        />

</Routes>

</HashRouter>
  );
}

export default App;