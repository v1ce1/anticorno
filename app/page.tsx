import { connection } from "next/server";
import { SiteFrame } from "@/components/site-frame";
import { discordAuthorizeUrl } from "@/lib/discord";

export default async function Home() {
  await connection();

  return (
    <SiteFrame>
      <p className="lead">
        O bot que você adiciona às conexões do seu Discord. Ele entra no seu
        perfil para você não ser corno.
      </p>
      <a
        className="cta"
        href={discordAuthorizeUrl}
        rel="noopener noreferrer"
        aria-describedby="autorizacao"
      >
        Adicionar ao meu perfil
      </a>
      <p className="note" id="autorizacao">
        A autorização abre no site oficial do Discord. Sua senha não passa por
        aqui.
      </p>
    </SiteFrame>
  );
}
