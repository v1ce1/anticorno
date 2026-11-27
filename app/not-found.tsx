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
      <section className="hero">
        <div className="wrap hero-copy">
          <h1>Página não encontrada</h1>
          <p className="lead">Esse endereço não existe.</p>
          <Link className="button" href="/">
            Voltar ao início
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
