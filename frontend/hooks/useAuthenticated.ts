import { useEffect, useState } from "react";
import checkSession from "@services/auth/checkSession";

const useAuthenticated = () => {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    checkSession()
      .then(() => {
        if (active) {
          setAuthenticated(true);
        }
      })
      .catch(() => {
        if (active) {
          setAuthenticated(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return authenticated;
};

export default useAuthenticated;
