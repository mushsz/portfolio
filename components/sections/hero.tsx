import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";
import { Showcase } from "./showcase";

export function Hero() {
  return (
    <section id="top" className="flex min-h-svh items-center overflow-clip pt-28 pb-16 lg:pt-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="text-[15px] text-muted">
            {profile.role} · {profile.city}, {profile.country}
          </p>
          <h1 className="type-heading mt-5 text-[length:clamp(2.75rem,5vw,4.25rem)] leading-[0.98]">
            {profile.headline}
          </h1>
          <p className="mt-7 max-w-[30em] text-lg leading-relaxed text-pretty text-muted">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#trabalhos" variant="primary">
              Ver projetos
            </ButtonLink>
            <ButtonLink href="#contato">Contato</ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Showcase />
        </div>
      </div>
    </section>
  );
}
