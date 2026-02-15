"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./nav-link.module.css";

export default function NavLink({ href, children }) {
  const path = usePathname();
  const styleClass =
    path === href ? `${styles.active} ${styles.link}` : styles.link;

  return (
    <Link href={href} className={styleClass}>
      {children}
    </Link>
  );
}
