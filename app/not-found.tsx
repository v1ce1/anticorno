import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { SiteFrame } from "@/components/site-frame";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default async function NotFound() {
  await connection();

  return (
    <SiteFrame>
      <div className="stack">
        <div className="copy">
          <h1 className="name">Página não encontrada</h1>
          <p className="lead">Esse endereço não existe.</p>
          <Link className="cta" href="/">
            Voltar ao início
          </Link>
        </div>
      </div>
    </SiteFrame>
  );
}
