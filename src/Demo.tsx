import { useEnglish } from "./idioma";
import { useEffect, useRef } from "react";

export function Demo({
  url,
  nombre,
  volver,
}: {
  url: string;
  nombre: string;
  volver: () => void;
}) {
  const en = useEnglish();
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const close = (event: MessageEvent) => {
      if (
        event.source === frame.current?.contentWindow &&
        event.data === "demo:volver"
      )
        volver();
    };
    window.addEventListener("message", close);
    return () => {
      window.removeEventListener("message", close);
      el.close();
    };
  }, [volver]);
  return (
    <dialog
      className="demo-integrada"
      ref={dialog}
      aria-label={(en ? "Preview of " : "Vista de ") + nombre}
      onCancel={(e) => {
        e.preventDefault();
        volver();
      }}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <iframe
        ref={frame}
        title={(en ? "Preview of " : "Vista de ") + nombre}
        src={url}
      />
    </dialog>
  );
}
