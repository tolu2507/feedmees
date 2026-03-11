import Splash from './components/splashcomponent';
import {useEffect, useState} from 'react';
import Landing from './components/landingcomponent';

export default function LandingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const interval = setTimeout(() => setShow(false), 5000);

    return () => {
      clearInterval(interval);
    };
  }, [show]);

  if (show) {
    return <Splash />;
  }

  return <Landing />;
}
