import heroWebp from "../assets/hero/hero.webp";

/** Même photo et même voile que la timeline (`da-gantt-photo`). Pas un troisième décor. */
export function PhotoBackdrop() {
  return (
    <>
      <div className="da-gantt-photo da-app-photo" style={{ backgroundImage: `url(${heroWebp})` }} aria-hidden="true" />
      <div className="da-gantt-veil da-app-veil" aria-hidden="true" />
    </>
  );
}
