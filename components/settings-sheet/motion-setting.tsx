import { AudioLines } from "lucide-react";

export function MotionSetting() {
  return (
    <section aria-labelledby="settings-motion">
      <h3 id="settings-motion" className="settings-heading">
        <AudioLines className="size-4" strokeWidth={1.75} />
        Gentle by default
      </h3>
      <p className="text-muted-foreground text-xs leading-relaxed">
        Animations and smooth scrolling automatically quiet down when your device asks for reduced
        motion.
      </p>
    </section>
  );
}
