import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { LayoutGroup } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SplashScreen from "./components/SplashScreen";

function App() {
  const [appState, setAppState] = useState("splash"); // "splash", "moving", "complete"

  useEffect(() => {
    // Only start smooth scrolling once the splash screen is out of the way
    if (appState === "splash") return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [appState]);

  return (
    <div className="min-h-screen bg-base-200">
      <LayoutGroup>
        {appState === "splash" ? (
          <SplashScreen setAppState={setAppState} />
        ) : (
          <>
            <Navbar appState={appState} setAppState={setAppState} />
            <main>
              <Home appState={appState} />
            </main>
          </>
        )}
      </LayoutGroup>
    </div>
  );
}

export default App;
