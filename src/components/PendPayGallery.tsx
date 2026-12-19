import { useState } from "react";
import { ArrowLeft, ArrowRight, ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const screens = [
  { id: "wallet", title: "Wallet", width: 898, height: 1654, alt: "PendPay wallet with a transfer notification and shortcuts for contracts, transfers and withdrawals" },
  { id: "contracts", title: "Contracts", width: 860, height: 1680, alt: "Contract list with search, status and role filters, and released milestones" },
  { id: "activity", title: "Activity", width: 822, height: 1710, alt: "Contract flow chart and transaction history showing transfers and locked funds" },
];

function Screen({ index, variant = "full" }: { index: number; variant?: "preview" | "gallery" | "full" }) {
  const screen = screens[index];
  const responsive = variant !== "full";
  const sizes = variant === "preview"
    ? "(max-width: 740px) 24vw, (max-width: 1280px) 12vw, 160px"
    : "(max-width: 740px) 27vw, 300px";
  return <img
    src={`/images/pendpay/${screen.id}${responsive ? "-320" : ""}.webp`}
    {...(responsive ? { srcSet: `/images/pendpay/${screen.id}-320.webp 320w, /images/pendpay/${screen.id}-640.webp 640w`, sizes } : {})}
    alt={variant === "preview" ? "" : screen.alt}
    width={screen.width} height={screen.height} loading={variant === "full" ? "eager" : "lazy"} decoding="async" />;
}

export function PendPayPreview() {
  return (
    <div className="art pendpay" aria-hidden="true">
      {[1, 0, 2].map(index => <Screen key={index} index={index} variant="preview" />)}
    </div>
  );
}

function EnlargeScreen({ index }: { index: number }) {
  const [active, setActive] = useState(index);
  function move(direction: number) {
    setActive(current => (current + direction + screens.length) % screens.length);
  }

  return (
    <Dialog onOpenChange={open => { if (open) setActive(index); }}>
      <DialogTrigger className="screen-trigger" aria-label={"Enlarge " + screens[index].title + " screenshot"}>
        <Screen index={index} variant="gallery" />
        <span>{screens[index].title} <ZoomIn size={17} aria-hidden="true" /></span>
      </DialogTrigger>
      <DialogContent className="screen-viewer" onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
        <DialogTitle aria-live="polite">PendPay · {screens[active].title}</DialogTitle>
        <DialogDescription className="sr-only">Redacted mobile screenshot. Use left and right arrows to change screens.</DialogDescription>
        <Screen index={active} />
        <div className="viewer-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous screenshot"><ArrowLeft size={20} /></button>
          <span>{active + 1} of {screens.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next screenshot"><ArrowRight size={20} /></button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function PendPayGallery() {
  return (
    <figure className="pendpay-gallery">
      <div className="screens">
        {screens.map((screen, index) => <EnlargeScreen key={screen.id} index={index} />)}
      </div>
      <figcaption>PendPay mobile app · Personal and financial details redacted. Select a screen to enlarge it.</figcaption>
    </figure>
  );
}
