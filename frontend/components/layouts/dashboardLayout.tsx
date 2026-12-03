import React, { useEffect, useState, type ReactNode } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { LuBriefcase, LuImages, LuLayers } from "react-icons/lu";
import Icon from "@components/atoms/Icon";
import Breadcrumbs, { type BreadcrumbItem } from "@components/molecules/Breadcrumbs";
import LoadingOverlay from "@components/molecules/LoadingOverlay";
import { Toaster } from "react-hot-toast";
import DashboardSideNav, {
  type DashboardNavGroup,
} from "@components/organisms/DashboardSideNav";
import checkSession from "@services/auth/checkSession";
import userSignOut from "@services/auth/userSignOut";
import styles from "./dashboardLayout.module.css";

const groups: DashboardNavGroup[] = [
  {
    label: "",
    items: [
      { href: "/dashboard/experience", label: "Experience", icon: <Icon icon={LuBriefcase} /> },
      { href: "/dashboard/portfolio", label: "Portfolio", icon: <Icon icon={LuImages} /> },
      { href: "/dashboard/stack", label: "Tech stack", icon: <Icon icon={LuLayers} /> },
    ],
  },
];

const normalizePath = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

const breadcrumbItems = (pathname: string): BreadcrumbItem[] => {
  const path = normalizePath(pathname);
  const section = groups
    .flatMap((group) => group.items)
    .find((item) => {
      const href = normalizePath(item.href);
      return path === href || path.startsWith(`${href}/`);
    });

  return [
    { href: "/dashboard", label: "Dashboard" },
    ...(section ? [{ href: section.href, label: section.label }] : []),
  ];
};

type DashboardLayoutProps = {
  children: ReactNode;
  /** Keep the preload overlay up while this page is still fetching. */
  loading?: boolean;
  loadingLabel?: string;
};

export default function DashboardLayout({
  children,
  loading = false,
  loadingLabel = "Loading dashboard.",
}: DashboardLayoutProps) {
  const router = useRouter();
  const { pathname } = router;
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    checkSession()
      .then(() => {
        if (active) {
          setAuthorized(true);
        }
      })
      .catch(() => {
        if (active) {
          router.replace("/auth/signin");
        }
      });

    return () => {
      active = false;
    };
  }, [router]);

  const logout = async () => {
    await userSignOut();
    router.replace("/auth/signin");
  };

  const showOverlay = !authorized || loading;
  const overlayLabel = authorized ? loadingLabel : "Checking your session.";

  return (
    <>
      <Head>
        <title>Rakheoana Lefela | Dashboard</title>
        <meta name="description" content="Dashboard" />
        <link rel="icon" href="/logo.ico" />
      </Head>
      <Toaster
        position="bottom-left"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: "#171e2e",
            color: "#f2f4f8",
            border: "1px solid #2c3550",
          },
        }}
      />
      {showOverlay ? <LoadingOverlay label={overlayLabel} /> : null}
      <div className={styles.shell} aria-hidden={showOverlay || undefined} aria-busy={showOverlay}>
        <DashboardSideNav groups={groups} pathname={pathname} onLogout={logout} />
        <div className={styles.content}>
          <Breadcrumbs items={breadcrumbItems(pathname)} />
          {children}
        </div>
      </div>
    </>
  );
}
