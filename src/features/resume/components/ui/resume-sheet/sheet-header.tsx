import { formatPhone } from "@/shared/utils/format-phone";
import { joinFilled } from "@/shared/utils/join-filled";

/** Garante o protocolo do link. Ex.: "maria.dev" → "https://maria.dev". */
const toUrl = (value: string) =>
  /^https?:\/\//.test(value) ? value : `https://${value}`;

type SheetHeaderProps = {
  info: ResumeData["info"];
};

export const SheetHeader = ({ info }: SheetHeaderProps) => {
  const contacts = joinFilled([formatPhone(info.phone), info.email], " | ");
  const links = [
    { label: "LinkedIn", url: info.linkedin },
    { label: "Portfólio", url: info.portfolio },
  ].filter(({ url }) => url);

  const hasDetails = !!info.address || !!contacts || links.length > 0;

  if (!info.fullName && !info.headline && !hasDetails) return null;

  return (
    <header className="text-center">
      {info.fullName && (
        <h1 className="text-[22pt] font-bold leading-tight tracking-tight text-neutral-950">
          {info.fullName}
        </h1>
      )}

      {info.headline && (
        <p className="mt-[0.7mm] text-[12pt] text-neutral-700">
          {info.headline}
        </p>
      )}

      {hasDetails && (
        <div className="mt-[2mm] text-neutral-600">
          {info.address && <p>{info.address}</p>}
          {contacts && <p>{contacts}</p>}
          {links.length > 0 && (
            <p>
              {links.map(({ label, url }, index) => (
                <span key={label}>
                  {index > 0 && " | "}
                  {label}:{" "}
                  <a
                    href={toUrl(url)}
                    className="text-neutral-800 underline decoration-neutral-300 underline-offset-2"
                  >
                    {url}
                  </a>
                </span>
              ))}
            </p>
          )}
        </div>
      )}
    </header>
  );
};
