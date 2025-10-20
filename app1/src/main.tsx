import { StrictMode, Suspense, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import lookup from "./index.module.css";
import { createBrowserRouter, Link, Outlet, useLocation } from "react-router";
import { RouterProvider } from "react-router";
import type { RouteObject } from "react-router";

const styles = new Map<string, HTMLElement>();

const cx = (...args: string[]) =>
  args
    .flatMap((arg) => arg.split(" "))
    .map((className) => lookup[className] || className)
    .join(" ");

export default function Root() {
  const location = useLocation();
  const parentSegment = location.pathname.split("/")[1];
  useLayoutEffect(() => {
    const style = styles.get(parentSegment);
    if (!style) {
      return;
    }

    if (document.head.contains(style)) {
      document.head.append(style);
    }
    return () => {
      style.remove();
    };
  }, [parentSegment]);

  return (
    <div>
      <header
        className={cx(
          "flex",
          "gap-2",
          "border-b",
          "bg-blue-100",
          "border-blue-300",
          "px-4",
        )}
      >
        I'm a header
        <Link
          className={cx(
            "text-blue-600",
            "underline",
            "hover:text-blue-777777700",
          )}
          to="/app2"
        >
          App2
        </Link>
        <Link
          className={cx("text-blue-600", "underline", "hover:text-blue-700")}
          to="/app3"
        >
          App3
        </Link>
      </header>
      <main className={cx("p-4", "border", "mt-4", "mx-1", "bg-gray-100")}>
        This is the main content of the root route.
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

const routes: RouteObject[] = [
  {
    id: "root",
    path: "/",
    element: <Root />,
    children: [
      {
        id: "_boundary",
        element: <Outlet />,
        hydrateFallbackElement: <div>Loading...</div>,
      },
    ],
  },
];

type Manifest = {
  "src/main.tsx": {
    file: "app2.js";
    name: "main";
    src: "src/main.tsx";
    isEntry: true;
  };
  "style.css": {
    file: "app2.css";
    src: "style.css";
  };
};

const router = createBrowserRouter(routes, {
  async patchRoutesOnNavigation({ path, patch }) {
    const patchApp = async (path: string, origin: string) => {
      const manifestUrl = new URL("/.vite/manifest.json", origin);
      const manifest: Manifest = await fetch(manifestUrl).then((res) =>
        res.json(),
      );
      const cssUrl = new URL(manifest["style.css"].file, origin);
      const css = await fetch(cssUrl).then((r) => r.text());
      const jsUrl = new URL(manifest["src/main.tsx"].file, origin);

      const element = document.createElement("style");

      const mod = await import(/* @vite-ignore */ jsUrl.href);

      element.textContent = css;
      document.head.append(element);
      styles.set(path.split("/")[1], element);
      patch("_boundary", mod.default);
    };
    if (path.startsWith("/app2")) {
      await patchApp(path, "http://localhost:5174");
    }
    if (path.startsWith("/app3")) {
      await patchApp(path, "http://localhost:5175");
    }
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
