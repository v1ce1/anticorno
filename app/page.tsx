import Image from "next/image";
import { connection } from "next/server";
import { DiscordPhone } from "@/components/discord-phone";
import { SiteFrame } from "@/components/site-frame";
import { discordAuthorizeUrl } from "@/lib/discord";

const points = [
  "Entradas e saídas em call",
  "Mensagens enviadas e apagadas",
  "Troca de ícone, apelido e usuário",
  "Atividade do servidor em tempo real",
];

export default async function Home() {
  await connection();

  return (
    <SiteFrame>
      <div className="stack">
        <div className="copy">
          <div className="emblem">
            <Image
              src="/emblema.png"
              alt="Emblema do Anti Corno: touro dentro de um sinal de proibido."
              fill
              priority
              sizes="96px"
            />
          </div>
          <p className="eyebrow">Atividade em tempo real</p>
          <h1 className="name">Anti Corno</h1>
          <p className="lead">
            O bot que você adiciona às conexões do seu Discord. Ele fica no
            seu perfil para você não ser corno.
          </p>
          <ul className="points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <a
            className="cta"
            href={discordAuthorizeUrl}
            rel="noopener noreferrer"
            aria-describedby="autorizacao"
          >
            Adicionar ao meu perfil
          </a>
          <p className="note" id="autorizacao">
            A autorização abre no site oficial do Discord. Sua senha não passa
            por aqui.
          </p>
        </div>
        <DiscordPhone />
      </div>
    </SiteFrame>
  );
}
