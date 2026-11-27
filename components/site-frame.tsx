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
        {children}
        <p className="credit">Essa ferramenta foi desenvolvida por @i_want_him</p>
        <p className="domain">anticorno.com</p>
      </div>
    </main>
  );
}
