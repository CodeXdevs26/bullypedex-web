"use client";

/**
 * Client store for the registration flow (/registry/apply/**).
 *
 * The selected registration type lives here and in the `?type=` query param so
 * every step can be deep-linked. Form values are kept in sessionStorage so a
 * refresh does not lose the user's progress. Uploaded files are only kept as
 * object URLs (frontend-only, nothing is sent anywhere yet).
 */
import { useSearchParams } from "next/navigation";
import React from "react";
import {
  isRegistrationSlug,
  type PhotoSlotKey,
  type RegistrationApplication,
  type RegistrationSlug,
} from "@/lib/mock/registry";

export type FileMeta = { name: string; size: number; url?: string };

export type DogInfo = {
  name: string;
  breed: string;
  sex: "Male" | "Female";
  dob: string;
  color: string;
  microchip: string;
};

export type Paperwork = {
  registry: string;
  number: string;
  front?: FileMeta;
  back?: FileMeta;
  extras: FileMeta[];
};

export type ParentInfo = { name: string; reg: string; color: string };
export type Puppy = {
  id: string;
  name: string;
  color: string;
  sex: "Male" | "Female";
};

export type LitterInfo = {
  breed: string;
  dob: string;
  identifier: string;
  sire: ParentInfo;
  dam: ParentInfo;
  puppies: Puppy[];
  groupPhoto?: FileMeta;
};

export type Address = {
  country: string;
  state: string;
  city: string;
  street: string;
  zip: string;
};

export type RegistrationState = {
  slug: RegistrationSlug;
  dog: DogInfo;
  paperwork: Paperwork;
  litter: LitterInfo;
  photos: Partial<Record<PhotoSlotKey, FileMeta>>;
  address: Address;
  paidAt?: string;
  /** The application the user last paid for; survives starting a new draft. */
  submitted?: RegistrationApplication;
};

const emptyParent: ParentInfo = { name: "", reg: "", color: "" };

export const INITIAL_REGISTRATION: RegistrationState = {
  slug: "single",
  dog: {
    name: "",
    breed: "American Bully",
    sex: "Male",
    dob: "",
    color: "",
    microchip: "",
  },
  paperwork: { registry: "", number: "", extras: [] },
  litter: {
    breed: "American Bully",
    dob: "",
    identifier: "",
    sire: emptyParent,
    dam: emptyParent,
    puppies: [
      { id: "p1", name: "", color: "", sex: "Male" },
      { id: "p2", name: "", color: "", sex: "Female" },
    ],
  },
  photos: {},
  address: {
    country: "United States",
    state: "",
    city: "",
    street: "",
    zip: "",
  },
};

type Ctx = {
  state: RegistrationState;
  /** true once the stored draft has been read */
  ready: boolean;
  update: (patch: Partial<RegistrationState>) => void;
  reset: () => void;
};

const STORAGE_KEY = "bp_registration_draft";
const RegistrationContext = React.createContext<Ctx | null>(null);

export function RegistrationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] =
    React.useState<RegistrationState>(INITIAL_REGISTRATION);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw)
        setState({
          ...INITIAL_REGISTRATION,
          ...(JSON.parse(raw) as Partial<RegistrationState>),
        });
    } catch {
      // ignore corrupt storage
    }
    setReady(true);
  }, []);

  // Persist only after the stored draft is in state; writing earlier would
  // overwrite it with the empty draft (visible on reload, and in StrictMode).
  React.useEffect(() => {
    if (!ready) return;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, ready]);

  const value = React.useMemo<Ctx>(
    () => ({
      state,
      ready,
      update: (patch) => setState((s) => ({ ...s, ...patch })),
      reset: () =>
        setState((s) => ({
          ...INITIAL_REGISTRATION,
          slug: s.slug,
          submitted: s.submitted,
        })),
    }),
    [state, ready],
  );

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const ctx = React.useContext(RegistrationContext);
  if (!ctx)
    throw new Error(
      "useRegistration must be used inside <RegistrationProvider>",
    );
  return ctx;
}

/**
 * The active registration type: `?type=` wins, otherwise the stored one.
 * Must be rendered inside <Suspense> (uses useSearchParams).
 */
export function useFlowSlug(): RegistrationSlug {
  const params = useSearchParams();
  const { state, update } = useRegistration();
  const fromUrl = params.get("type");
  const slug = isRegistrationSlug(fromUrl) ? fromUrl : state.slug;

  React.useEffect(() => {
    if (slug !== state.slug) update({ slug });
  }, [slug, state.slug, update]);

  return slug;
}

/** Build a flow URL that keeps the registration type. */
export const flowHref = (path: string, slug: RegistrationSlug) =>
  `${path}?type=${slug}`;
