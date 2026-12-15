import { ExternalLink } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import azureAdministrator from "../assets/certifications/azure-administrator.webp";
import azureDevOpsExpert from "../assets/certifications/azure-devops-expert.webp";
import metaFrontEnd from "../assets/certifications/meta-front-end.webp";

const certifications = [
  {
    title: "DevOps Engineer Expert",
    issuer: "Microsoft",
    code: "AZ-400",
    validity: "2023 - 2027",
    image: azureDevOpsExpert,
    href: "https://learn.microsoft.com/api/credentials/share/en-us/LuizGustavodaSilvaVasconcellos-1293/612E783D2FD20F8C?sharingId",
  },
  {
    title: "Azure Administrator Associate",
    issuer: "Microsoft",
    code: "AZ-104",
    validity: "2023 - 2027",
    image: azureAdministrator,
    href: "https://learn.microsoft.com/api/credentials/share/en-us/LuizGustavodaSilvaVasconcellos-1293/C0A9A9ED3C10167A?sharingId=BF898E5C3F4DBBF",
  },
  {
    title: "Meta Front-End Developer",
    issuer: "Meta",
    code: "Coursera",
    validity: "2024 - sem expiração",
    image: metaFrontEnd,
    href: "https://www.coursera.org/account/accomplishments/professional-cert/YJ58GVG6W24E",
  },
];

export function Certification() {
  return (
    <section
      id="certification"
      aria-labelledby="certification-title"
      className="container max-w-5xl mx-auto border-t border-gray-100 py-14 md:py-20"
    >
      <SectionHeading
        id="certification-title"
        title="Certificações"
        description="Credenciais verificáveis da Microsoft e da Meta."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {certifications.map((certification) => (
          <a
            key={certification.title}
            href={certification.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center rounded-2xl border bg-card p-6 text-center shadow-sm transition hover:border-cyan-700/40 hover:shadow-md motion-reduce:transition-none"
          >
            <img
              src={certification.image}
              alt=""
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
              className="h-24 w-24 object-contain"
            />
            <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-slate-950">
              {certification.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-gray-600">
              {certification.issuer} · {certification.code}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {certification.validity}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-800 group-hover:underline group-hover:underline-offset-4">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Ver credencial
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
