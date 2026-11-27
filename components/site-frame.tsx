import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { discordAuthorizeUrl } from "@/lib/discord";

type SiteFrameProps = {
  children: ReactNode;
};

export function SiteFrame({ children }: SiteFrameProps) {
  return (
    <div className="page">
      <div className="atmosphere" aria-hidden="true">
        <div className="wash wash-a" />
        <div className="wash wash-b" />
        <div className="dots dots-slow" />
        <div className="dots dots-fast" />
      </div>
      <header className="nav">
        <div className="nav-inner">
          <Link className="brand" href="/">
            <Image
              src="/emblema.png"
              alt=""
              width={22}
              height={22}
              className="brand-mark"
            />
            Anti Corno
          </Link>
          <a
            className="button button-compact"
            href={discordAuthorizeUrl}
            rel="noopener noreferrer"
            aria-label="Adicionar ao meu perfil"
          >
            Adicionar
          </a>
        </div>
      </header>
      <main>{children}</main>
      <footer className="foot">
        <p>Essa ferramenta foi criada por i_want_him</p>
        <p>anticorno.com</p>
      </footer>
    </div>
  );
}
