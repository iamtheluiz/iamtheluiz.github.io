import { SectionHeading } from "./SectionHeading";

const education = [
  {
    degree: "CST em Gestão da Tecnologia da Informação",
    institution: "UNINTER - Centro Universitário Internacional",
    period: "Março de 2024 - Setembro de 2026",
    details: [
      "Fundamentos de tecnologia da informação",
      "Gestão de projetos e metodologias ágeis",
      "Segurança da informação e governança de TI",
      "Banco de dados e análise de dados",
      "Média global: 9,21 / 10 (ponderada pela carga horária das 32 disciplinas)",
    ],
  },
  {
    degree: "Bacharelado em Engenharia da Computação",
    institution: "Universidade São Judas Tadeu",
    period: "Janeiro de 2019 - Dezembro de 2023",
    details: [
      "Bolsista integral pelo programa 100% Universitário, com base em excelência no desempenho do vestibular de ingresso",
      "Representante de turma em 2021, atuando como intermediário entre alunos e corpo docente para solucionar demandas acadêmicas e fortalecer a comunicação institucional",
      "Média global: 94,78 / 100",
    ],
  },
  {
    degree: "Técnico em Informática para Internet",
    institution: "ETEC - Centro Paula Souza",
    period: "Janeiro de 2016 - Dezembro de 2018",
    details: [
      "Desenvolvimento de sistemas web com PHP, JavaScript, HTML e CSS",
      "Lógica de programação e análise de sistemas",
    ],
  },
];

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="container max-w-5xl mx-auto border-t border-gray-100 py-14 md:py-20"
    >
      <SectionHeading
        id="education-title"
        title="Formação Acadêmica"
        description="Formação em engenharia, gestão e desenvolvimento de software."
      />

      <div className="border-l border-gray-200 pl-8 md:pl-10">
        {education.map((item, index) => (
          <div
            key={item.degree}
            className={
              index === education.length - 1
                ? "relative"
                : "relative pb-12"
            }
          >
            <span
              aria-hidden="true"
              className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full bg-cyan-700 ring-4 ring-white md:-left-[46px]"
            />
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">
              {item.degree}
            </h3>
            <p className="mt-1 text-base font-medium text-gray-800">
              {item.institution}
            </p>
            <p className="mt-1 text-sm font-medium text-gray-500">
              {item.period}
            </p>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-600 marker:text-cyan-700/70">
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
