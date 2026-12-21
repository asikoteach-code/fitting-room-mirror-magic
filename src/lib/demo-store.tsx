import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { initialCategories, initialKiosks, initialProducts } from "./demo-data";
import type { Category, KioskDevice, Product } from "./types";

export type DemoRole = "owner" | "admin";

interface DemoStoreValue {
  products: Product[];
  categories: Category[];
  kiosks: KioskDevice[];
  demoRole: DemoRole | null;
  authenticated: boolean;
  authReady: boolean;
  startDemo: (role: DemoRole) => void;
  endDemo: () => Promise<void>;
  saveProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  saveCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  saveKiosk: (kiosk: KioskDevice) => void;
}

const DemoStoreContext = createContext<DemoStoreValue | null>(null);

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [kiosks, setKiosks] = useState<KioskDevice[]>(initialKiosks);
  const [demoRole, setDemoRole] = useState<DemoRole | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const savedRole = sessionStorage.getItem("fittora-demo-role");
    if (savedRole === "owner" || savedRole === "admin") setDemoRole(savedRole);
    void supabase.auth.getSession().then(({ data }) => {
      setAuthenticated(Boolean(data.session));
      setAuthReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthenticated(Boolean(session));
      setAuthReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo<DemoStoreValue>(() => ({
    products,
    categories,
    kiosks,
    demoRole,
    authenticated,
    authReady,
    startDemo: (role) => {
      sessionStorage.setItem("fittora-demo-role", role);
      setDemoRole(role);
    },
    endDemo: async () => {
      sessionStorage.removeItem("fittora-demo-role");
      setDemoRole(null);
      if (authenticated) await supabase.auth.signOut();
    },
    saveProduct: (product) => setProducts((current) => {
      const exists = current.some((item) => item.id === product.id);
      return exists ? current.map((item) => item.id === product.id ? product : item) : [product, ...current];
    }),
    deleteProduct: (id) => setProducts((current) => current.filter((item) => item.id !== id)),
    saveCategory: (category) => setCategories((current) => {
      const exists = current.some((item) => item.id === category.id);
      return exists ? current.map((item) => item.id === category.id ? category : item) : [...current, category];
    }),
    deleteCategory: (id) => setCategories((current) => current.filter((item) => item.id !== id)),
    saveKiosk: (kiosk) => setKiosks((current) => {
      const exists = current.some((item) => item.id === kiosk.id);
      return exists ? current.map((item) => item.id === kiosk.id ? kiosk : item) : [...current, kiosk];
    }),
  }), [products, categories, kiosks, demoRole, authenticated, authReady]);

  return <DemoStoreContext.Provider value={value}>{children}</DemoStoreContext.Provider>;
}

export function useDemoStore() {
  const value = useContext(DemoStoreContext);
  if (!value) throw new Error("useDemoStore must be used within DemoStoreProvider");
  return value;
}
