import Image from "next/image";
import { connection } from "next/server";
import { SiteFrame } from "@/components/site-frame";
import { discordAuthorizeUrl } from "@/lib/discord";

export default async function Home() {
  await connection();

  return (
    <SiteFrame>
      <section className="hero">
        <div className="wrap hero-copy">
          <div className="emblem">
            <Image
              src="/emblema.png"
              alt="Emblema do Anti Corno: touro dentro de um sinal de proibido."
              fill
              priority
              sizes="112px"
            />
          </div>
          <h1>Anti Corno</h1>
          <p className="lead">
            O bot que você adiciona às conexões do seu Discord. Ele fica no
            seu perfil para você não ser corno.
          </p>
          <a
            className="button"
            href={discordAuthorizeUrl}
            rel="noopener noreferrer"
            aria-describedby="autorizacao"
          >
            Adicionar ao meu perfil
          </a>
          <p className="fine" id="autorizacao">
            A autorização abre no site oficial do Discord.
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
