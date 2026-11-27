"use client";

import { useEffect, useRef, useState } from "react";

type Activity = {
  id: string;
  name: string;
  action: string;
  photo: boolean;
};

const ACTIONS = [
  "entrou na call Geral",
  "enviou uma mensagem em #geral",
  "apagou uma mensagem em #geral",
  "alterou sua foto de perfil",
  "mudou seu nome de usuário",
  "saiu da call Geral",
  "iniciou uma transmissão de tela",
  "alterou seu apelido no servidor",
  "entrou na call Bate-papo",
  "editou uma mensagem em #geral",
];

const PHOTO_ACTION = "alterou sua foto de perfil";

const STEP = 92;

function seed(): Activity[] {
  return ACTIONS.slice(0, 3).map((action, index) => ({
    id: `seed-${index}`,
    name: "Luiz",
    action,
    photo: false,
  }));
}

function whenLabel(index: number) {
  if (index === 0) return "agora";
  if (index === 1) return "1 min";
  return "2 min";
}

export function DiscordPhone() {
  const tiltRef = useRef<HTMLDivElement>(null);
  const allowTilt = useRef(false);
  const cursor = useRef(3);
  const photoChanged = useRef(false);
  const [items, setItems] = useState<Activity[]>(seed);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      allowTilt.current = fine.matches && !reduce.matches;
    };
    sync();
    reduce.addEventListener("change", sync);
    fine.addEventListener("change", sync);

    let alive = true;
    let tickTimer = 0;
    let trimTimer = 0;

    const push = () => {
      const action = ACTIONS[cursor.current % ACTIONS.length];
      cursor.current += 1;
      const photo = photoChanged.current;
      if (action === PHOTO_ACTION) photoChanged.current = true;
      const id = `live-${cursor.current}`;
      setItems((current) => [{ id, name: "Luiz", action, photo }, ...current].slice(0, 4));
      window.clearTimeout(trimTimer);
      trimTimer = window.setTimeout(() => {
        if (!alive) return;
        setItems((current) => (current.length > 3 ? current.slice(0, 3) : current));
      }, 560);
    };

    const schedule = () => {
      window.clearTimeout(tickTimer);
      tickTimer = window.setTimeout(() => {
        if (!alive) return;
        push();
        schedule();
      }, 3400);
    };

    schedule();

    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      push();
      schedule();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      alive = false;
      window.clearTimeout(tickTimer);
      window.clearTimeout(trimTimer);
      document.removeEventListener("visibilitychange", onVisible);
      reduce.removeEventListener("change", sync);
      fine.removeEventListener("change", sync);
    };
  }, []);

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const shell = tiltRef.current;
    if (!shell || !allowTilt.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    shell.classList.add("is-live");
    shell.style.transform = `rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg)`;
  }

  function onPointerLeave() {
    const shell = tiltRef.current;
    if (!shell) return;
    shell.classList.remove("is-live");
    shell.style.transform = "";
  }

  return (
    <div
      className="phone-stage"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="phone-tilt" ref={tiltRef}>
        <div className="phone-shadow" />
        <div className="phone-pose">
        <div className="phone" aria-hidden="true">
          <div className="phone-front">
            <span className="phone-button phone-button-silent" />
            <span className="phone-button phone-button-volume" />
            <span className="phone-button phone-button-power" />
          <div className="phone-screen">
            <div className="phone-status">
              <span>18:43</span>
              <span className="phone-island" />
              <span className="phone-status-dots" />
            </div>
            <div className="phone-channel">
              <span className="phone-hash">#</span>
              <div>
                <strong>geral</strong>
                <small>ao vivo</small>
              </div>
            </div>
            <div className="phone-feed">
              {items.map((item, index) => (
                <article
                  className="phone-note"
                  key={item.id}
                  style={{
                    transform: `translateY(${index * STEP}px)`,
                    opacity: index > 2 ? 0 : 1,
                    zIndex: 10 - index,
                  }}
                >
                  <span className={item.photo ? "phone-avatar is-photo" : "phone-avatar"}>
                    {item.photo ? "" : "L"}
                  </span>
                  <span className="phone-copy">
                    <span className="phone-line">
                      <strong>{item.name}</strong>
                      <time>{whenLabel(index)}</time>
                    </span>
                    <span className="phone-action">{item.action}</span>
                  </span>
                </article>
              ))}
            </div>
            <div className="phone-composer">Mensagem em #geral</div>
          </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
