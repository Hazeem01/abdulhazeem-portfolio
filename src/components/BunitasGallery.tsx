const screens = [
  { id: "service-confirmation", title: "Service selection", width: 2544, height: 1684, alt: "Bunitas booking flow confirming the selected service and showing service variations with prices and durations." },
  { id: "service-catalogue", title: "Service catalogue", width: 2574, height: 1690, alt: "Bunitas services catalogue with category navigation, service cards, prices, durations and booking buttons." },
  { id: "find-a-pro", title: "Find a professional", width: 2602, height: 1690, alt: "Bunitas professional directory with search, sorting, category filters and a profile card." },
  { id: "appointment-detail", title: "Appointment details", width: 2496, height: 1672, alt: "Bunitas service detail with selectable variations, prices and an appointment booking panel." },
];

export function BunitasGallery() {
  return (
    <figure className="bunitas-gallery" aria-label="Bunitas product screens">
      <div className="bunitas-screens">
        {screens.map(screen => (
          <figure key={screen.id}>
            <img
              src={`/images/bunitas/${screen.id}-1000.webp`}
              srcSet={`/images/bunitas/${screen.id}-1000.webp 1000w, /images/bunitas/${screen.id}-1600.webp 1600w`}
              sizes="(max-width: 740px) 100vw, (max-width: 1100px) 50vw, 44vw"
              width={screen.width} height={screen.height}
              loading="lazy" decoding="async" alt={screen.alt}
            />
            <figcaption>{screen.title}</figcaption>
          </figure>
        ))}
      </div>
      <figcaption>Selected screens from the Bunitas service discovery and booking experience.</figcaption>
    </figure>
  );
}
