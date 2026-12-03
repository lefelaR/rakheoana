import Link from "next/link";
import styles from "./LoginLink.module.css";

type LoginLinkProps = {
  authenticated: boolean;
};

const LoginLink = ({ authenticated }: LoginLinkProps) => {
  const iconClass = authenticated ? "lni lni-unlock" : "lni lni-lock";

  return (
    <Link className={`page-scroll ${styles.link}`} href="/auth/signin">
      <i className={iconClass} aria-hidden="true" />
      <span>Login</span>
    </Link>
  );
};

export default LoginLink;
