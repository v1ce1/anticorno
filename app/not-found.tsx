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
      <p className="lead">Essa página não existe.</p>
      <Link className="cta" href="/">
        Voltar ao início
      </Link>
    </SiteFrame>
  );
}
