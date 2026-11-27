import Image from "next/image";
import type { ReactNode } from "react";

type SiteFrameProps = {
  children: ReactNode;
};

export function SiteFrame({ children }: SiteFrameProps) {
  return (
    <main className="screen">
      <div className="atmosphere" aria-hidden="true">
        <div className="wash wash-a" />
        <div className="wash wash-b" />
        <div className="dots dots-slow" />
        <div className="dots dots-fast" />
      </div>
      <div className="frame">
        <div className="stack">
          <div className="emblem">
            <Image
              src="/emblema.png"
              alt="Emblema do Anti Corno: touro dentro de um sinal de proibido."
              fill
              priority
              sizes="140px"
            />
          </div>
          <h1 className="name">Anti Corno</h1>
          {children}
        </div>
        <p className="domain">anticorno.com</p>
      </div>
    </main>
  );
}
