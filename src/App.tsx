import { Suspense, lazy, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  ImportGuide,
  clearImportGuideRequest,
  importGuideRequested,
  subscribeImportGuide,
} from "./components/ImportGuide";
import { CallDock } from "./components/CallDock";
import { PlanningWorkspace } from "./components/planning/PlanningWorkspace";
import { UnassignedPanel } from "./components/planning/UnassignedPanel";
import { PhotoBackdrop } from "./components/PhotoBackdrop";
import { Landing } from "./components/pitch/Landing";
import { BottomNav, Sidebar } from "./components/Sidebar";
import { Toaster } from "./components/Toaster";
import { TopBar } from "./components/TopBar";
import { Button } from "./components/ui/button";
import { CompanyWizard, ModeBanner, ModeChoice } from "./components/ModeGate";
import { EnterpriseNotice, LegalDocument, useLegalPage } from "./components/legal/Legal";
import { useData } from "./game/context";
import { DEMO_PROFILE, depotFromProfile, loadWorkspace, saveWorkspace, subscribeWorkspace } from "./game/workspace";
import type { ModalId, ViewId } from "./game/types";
import { RoutingNoticeHost } from "./components/RoutingPrivacy";
import { useRoutingVersion } from "./lib/routing";
import { usePrivateMode } from "./lib/routingPrivacy";

// Écrans chargés à la demande : la carte (Leaflet), le bilan, les vues de données, les réglages et l'intro
// ne pèsent pas sur le premier affichage de l'accueil et du planning.
const MapPanel = lazy(() => import("./components/planning/MapPanel").then((m) => ({ default: m.MapPanel })));
const GameDialogs = lazy(() => import("./components/GameDialogs").then((m) => ({ default: m.GameDialogs })));
const Tour = lazy(() => import("./components/pitch/Tour").then((m) => ({ default: m.Tour })));
const Report = lazy(() => import("./components/Report").then((m) => ({ default: m.Report })));
const Cinema = lazy(() => import("./components/pitch/Cinema").then((m) => ({ default: m.Cinema })));
const CrewSheet = lazy(() => import("./components/pitch/CrewSheet").then((m) => ({ default: m.CrewSheet })));
const SyntheseView = lazy(() => import("./components/WorkViews").then((m) => ({ default: m.SyntheseView })));
const ReglagesView = lazy(() => import("./components/WorkViews").then((m) => ({ default: m.ReglagesView })));
const CompaniesView = lazy(() => import("./components/SecondaryViews").then((m) => ({ default: m.CompaniesView })));
const CrewsView = lazy(() => import("./components/SecondaryViews").then((m) => ({ default: m.CrewsView })));
const LomacoView = lazy(() => import("./components/SecondaryViews").then((m) => ({ default: m.LomacoView })));
const PatientsView = lazy(() => import("./components/SecondaryViews").then((m) => ({ default: m.PatientsView })));
const TomorrowView = lazy(() => import("./components/SecondaryViews").then((m) => ({ default: m.TomorrowView })));
const VehiclesView = lazy(() => import("./components/SecondaryViews").then((m) => ({ default: m.VehiclesView })));

export function App() {
  const legal = useLegalPage();
  return (
    <>
      {legal ? <LegalDocument id={legal} /> : <AppScreen />}
      <RoutingNoticeHost />
      <Toaster />
    </>
  );
}

function AppScreen() {
  const profile = useSyncExternalStore(subscribeWorkspace, loadWorkspace, () => null);
  const [picking, setPicking] = useState<null | "choice" | "wizard">(null);
  const { phase, dispatch } = useData();
  const onChange = () => setPicking("choice");
  const chooseDemo = () => {
    const was = loadWorkspace()?.mode;
    saveWorkspace(DEMO_PROFILE);
    if (was !== "demo") dispatch({ type: "REPLAY" });
    setPicking(null);
  };

  if (picking === "wizard") {
    return (
      <Stage>
        <ModeBanner onChange={onChange} ecran="assistant-entreprise" />
        <CompanyWizard
          initial={profile?.mode === "entreprise" ? profile : null}
          onBack={() => setPicking("choice")}
          onEnter={(next, view, modal) => enterCompany(next, view, modal, dispatch, () => setPicking(null))}
        />
      </Stage>
    );
  }

  if (!profile) {
    return (
      <>
        <EnterpriseNotice />
        <Landing
          onCompany={() => setPicking("wizard")}
          choice={
            <ModeChoice
              embedded
              canCancel={false}
              onCancel={() => undefined}
              onDemo={chooseDemo}
              onCompany={() => setPicking("wizard")}
            />
          }
        />
      </>
    );
  }

  if (picking === "choice") {
    return (
      <Stage>
        <ModeBanner onChange={onChange} ecran="choix-mode" />
        <EnterpriseNotice />
        <ModeChoice
          canCancel
          onCancel={() => setPicking(null)}
          onDemo={chooseDemo}
          onCompany={() => setPicking("wizard")}
        />
      </Stage>
    );
  }

  if (profile.mode === "entreprise" && phase === "briefing") {
    return (
      <Stage>
        <ModeBanner onChange={onChange} ecran="ouverture" />
        <EnterpriseNotice />
        <p className="px-4 py-6 text-sm text-muted">Ouverture de {profile.companyName}…</p>
      </Stage>
    );
  }

  if (phase === "briefing") {
    return (
      <div className="min-h-dvh">
        <Landing onCompany={() => setPicking("wizard")} />
      </div>
    );
  }
  if (phase === "report") {
    return (
      <Stage>
        <ModeBanner onChange={onChange} ecran="bilan" />
        <EnterpriseNotice />
        <Suspense fallback={null}>
          <Report />
        </Suspense>
      </Stage>
    );
  }
  return <Dashboard onChangeMode={onChange} />;
}

function enterCompany(
  profile: Parameters<typeof saveWorkspace>[0],
  view: ViewId,
  modal: ModalId | undefined,
  dispatch: ReturnType<typeof useData>["dispatch"],
  done: () => void,
): void {
  saveWorkspace(profile);
  const depot = depotFromProfile(profile);
  if (!depot) return;
  dispatch({ type: "START_COMPANY", depot, amplitudeMin: profile.amplitudeMin, view });
  if (modal) dispatch({ type: "OPEN_MODAL", modal });
  done();
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="app-stage min-h-dvh text-ink">
      <PhotoBackdrop />
      <div className="app-stage-body">{children}</div>
    </div>
  );
}

function DataScreen({ children }: { children: ReactNode }) {
  const { dispatch } = useData();
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-line px-3">
        <button
          type="button"
          className="inline-flex h-11 items-center text-sm font-semibold text-brand"
          onClick={() => dispatch({ type: "SET_VIEW", view: "reglages" })}
        >
          Retour aux réglages
        </button>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

function RoutingBanner() {
  useRoutingVersion();
  const privateMode = usePrivateMode();
  if (privateMode) {
    return (
      <div className="routing-banner is-private" role="status">
        Adresses non envoyées. Photon et OSRM sont coupés. Les kilomètres sont estimés dans ce navigateur.
      </div>
    );
  }
  return null;
}

function LiveCalls() {
  const { live } = useData();
  if (!live) return null;
  return <CallDock />;
}

function Dashboard({ onChangeMode }: { onChangeMode: () => void }) {
  const { phase, view, dispatch } = useData();
  const profile = useSyncExternalStore(subscribeWorkspace, loadWorkspace, () => null);
  const [guide, setGuide] = useState(importGuideRequested);
  useEffect(() => {
    if (guide) clearImportGuideRequest();
  }, [guide]);
  useEffect(() => subscribeImportGuide(() => setGuide(true)), []);
  useEffect(() => {
    if (view !== "reglages") setGuide(false);
  }, [view]);
  const showGuide = guide && profile?.mode === "entreprise";
  const [entry] = useState(claimEntry);
  const [cinema, setCinema] = useState(entry.cinema);
  const [tour, setTour] = useState(() => entry.tour && !entry.cinema && !tourSeen());

  useEffect(() => {
    if (!tour || cinema) return;
    dispatch({ type: "SET_VIEW", view: "gantt" });
  }, [cinema, dispatch, tour]);

  return (
    <div className="app-frame text-ink">
      <PhotoBackdrop />
      <Sidebar />
      <div className="app-column">
        {phase === "review" && (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-navy px-3 py-2 text-sm text-white">
            <span>Journée clôturée. Les feuilles restent consultables, le planning de demain aussi.</span>
            <Button size="sm" variant="secondary" onClick={() => dispatch({ type: "SHOW_REPORT" })}>
              Revoir le bilan
            </Button>
          </div>
        )}
        <EnterpriseNotice />
        <TopBar onChangeMode={onChangeMode} />
        <RoutingBanner />
        <main className="min-h-0 flex-1">
          {showGuide ? (
            <ImportGuide onClose={() => setGuide(false)} />
          ) : (
            <Suspense fallback={null}>
              {view === "gantt" && <PlanningWorkspace />}
              {view === "carte" && (
                <div className="h-full">
                  <MapPanel />
                </div>
              )}
              {view === "file" && <UnassignedPanel />}
              {view === "synthese" && <SyntheseView />}
              {view === "reglages" && <ReglagesView />}
              {view === "tomorrow" && (
                <DataScreen>
                  <TomorrowView />
                </DataScreen>
              )}
              {view === "crews" && (
                <DataScreen>
                  <CrewsView />
                </DataScreen>
              )}
              {view === "vehicles" && (
                <DataScreen>
                  <VehiclesView />
                </DataScreen>
              )}
              {view === "patients" && (
                <DataScreen>
                  <PatientsView />
                </DataScreen>
              )}
              {view === "companies" && <CompaniesView />}
              {view === "lomaco" && <LomacoView />}
              {view === "feuille" && <CrewSheet />}
            </Suspense>
          )}
        </main>
        <BottomNav />
      </div>
      {phase === "playing" && <LiveCalls />}
      <Suspense fallback={null}>
        <GameDialogs />
      </Suspense>
      {cinema && (
        <Suspense fallback={null}>
          <Cinema
            onClose={() => {
              setCinema(false);
              dispatch({ type: "SET_VIEW", view: "gantt" });
              if (localStorage.getItem("ambux.tour.v1") !== "1") setTour(true);
            }}
          />
        </Suspense>
      )}
      {tour && !cinema && (
        <Suspense fallback={null}>
          <Tour onDone={() => setTour(false)} />
        </Suspense>
      )}
    </div>
  );
}

let entryLatch: { cinema: boolean; tour: boolean } | null = null;
let entryLatchTimer = 0;

function tourSeen(): boolean {
  try {
    return localStorage.getItem("ambux.tour.v1") === "1";
  } catch {
    return false;
  }
}

function claimEntry(): { cinema: boolean; tour: boolean } {
  if (entryLatch) return entryLatch;
  let cinema: boolean;
  let tour: boolean;
  try {
    cinema = sessionStorage.getItem("ambux.cinema") === "1";
    tour = sessionStorage.getItem("ambux.tour") === "1";
    sessionStorage.removeItem("ambux.cinema");
    sessionStorage.removeItem("ambux.tour");
  } catch {
    cinema = false;
    tour = false;
  }
  entryLatch = { cinema, tour };
  window.clearTimeout(entryLatchTimer);
  entryLatchTimer = window.setTimeout(() => {
    entryLatch = null;
  }, 100);
  return entryLatch;
}
