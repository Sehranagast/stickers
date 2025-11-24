import { useEffect, useState } from "react";

export default function useIdentity() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.netlifyIdentity;
    if (!id) return;
    const update = () => setUser(id.currentUser());

    id.on("init", () => {
      update();
      setReady(true);
    });
    id.on("login", update);
    id.on("logout", update);
    id.init();
    return () => {
      id.off("init", update);
      id.off("login", update);
      id.off("logout", update);
    };
  }, []);

  const openLogin = () =>
    window.netlifyIdentity && window.netlifyIdentity.open("login");
  const openSignup = () =>
    window.netlifyIdentity && window.netlifyIdentity.open("signup");
  const logout = () =>
    window.netlifyIdentity && window.netlifyIdentity.logout();

  return { user, ready, openLogin, openSignup, logout };
}
