/** Placeholder while premium treatment landings stream in (Cache Components / PPR). */
export function TreatmentLandingSkeleton() {
  return (
    <div
      className="min-h-[60vh] bg-gradient-to-b from-[#f8fcff] to-white"
      aria-busy="true"
      aria-label="Loading treatment page"
    />
  );
}