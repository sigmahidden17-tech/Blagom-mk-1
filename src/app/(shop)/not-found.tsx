import { ButtonLink } from "@/components/ui/Button";
import { routes } from "@/lib/routes";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[50vh] flex-col items-center justify-center gap-6 py-20 text-center">
      <p className="text-script text-text-accent">ой</p>
      <h1 className="text-h1">Такої сторінки немає</h1>
      <p className="text-body text-text-secondary">Можливо, набір уже розібрали. Подивіться інші або зберіть свій.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={routes.sets} arrow>
          Готові набори
        </ButtonLink>
        <ButtonLink href={routes.buildBox} variant="outline">
          Зібрати бокс
        </ButtonLink>
      </div>
    </div>
  );
}
