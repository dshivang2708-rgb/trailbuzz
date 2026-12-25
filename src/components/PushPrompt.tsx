import { useEffect, useState } from "react";
import { enablePush, pushAvailable } from "@/lib/push-client";

export function PushPrompt() {
  const [show, setShow] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    let off = false;
    try {
      if (localStorage.getItem("tb_push_dismissed")) off = true;
    } catch {}
    if (!off)
      pushAvailable().then((ok) => setShow(ok && Notification.permission === "default"));
  }, []);

  if (!show) return null;

  const dismiss = () => {
    try {
      localStorage.setItem("tb_push_dismissed", "1");
    } catch {}
    setShow(false);
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 w-72 max-w-[calc(100vw-6rem)] rounded-2xl border bg-card p-4 shadow-lg">
      <p className="text-sm font-medium">{note || "Get trip offers and new departures as notifications."}</p>
      <div className="mt-3 flex gap-2">
        {!note && (
          <button
            className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            onClick={() =>
              enablePush().then(
                (t) => (t ? setShow(false) : dismiss()),
                () => setNote("Could not turn on notifications. Please try again later."),
              )
            }
          >
            Allow
          </button>
        )}
        <button className="rounded-lg border px-3 py-2 text-sm" onClick={dismiss}>
          {note ? "Close" : "No thanks"}
        </button>
      </div>
    </div>
  );
}
