import Image from "next/image";
import { COMPARISON_COLUMNS, COMPARISON_INTRO, COMPARISON_ROWS } from "@/data/comparison";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * "How we compare" — semantic comparison table with the Epyra column
 * highlighted as a white card. Scrolls horizontally on small screens.
 */
export function Comparison() {
  return (
    <section id="compare" aria-labelledby="compare-heading" className="relative z-0">
      <Container width="global" className="py-section-md">
        <div className="flex flex-col gap-[56px] md:gap-[80px]">
          <Reveal>
            <h2 id="compare-heading" className="text-center">
              {COMPARISON_INTRO.title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="scrollbar-none -mx-(--padding-global) overflow-x-auto">
                <div className="px-(--padding-global)">
                  <table className="w-full min-w-[856px] table-fixed border-separate border-spacing-0">
                    <caption className="sr-only">
                      Epyra compared with hiring in-house or engaging freelancers
                    </caption>
                    <thead>
                      <tr>
                        <td className="border-divider h-[82px] w-[148px] border-b px-[16px] py-[14px] xl:w-auto" />
                        <th
                          scope="col"
                          className="bg-card border-divider h-[82px] rounded-t-[32px] border-x border-t px-[16px] py-[14px] text-center align-middle"
                        >
                          <span className="flex items-center justify-center gap-[4px]">
                            <Image
                              src="/Brand/epyra-dark-logo.png"
                              alt="Epyra"
                              width={1732}
                              height={468}
                              className="h-[22px] w-auto"
                            />
                          </span>
                        </th>
                        {COMPARISON_COLUMNS.map((column) => (
                          <th
                            key={column}
                            scope="col"
                            className="border-divider h-[82px] border-b px-[16px] py-[14px] text-center align-middle text-[15px] font-bold"
                          >
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_ROWS.map((row, rowIndex) => {
                        const isLast = rowIndex === COMPARISON_ROWS.length - 1;
                        return (
                          <tr key={row.label}>
                            <th
                              scope="row"
                              className="border-divider border-b px-[16px] py-[16px] text-left align-middle text-[15px] leading-[22px] font-bold"
                            >
                              {row.label}
                            </th>
                            <td
                              className={cn(
                                "bg-card border-divider border-x px-[20px] py-[16px] text-center align-middle text-[14px] leading-[20px] font-medium text-foreground",
                                isLast ? "rounded-b-[32px] border-b" : "border-b",
                              )}
                            >
                              {row.cells[0]}
                            </td>
                            <td className="border-divider border-b px-[20px] py-[16px] text-center align-middle text-[14px] leading-[20px] text-muted-foreground">
                              {row.cells[1]}
                            </td>
                            <td className="border-divider border-b px-[20px] py-[16px] text-center align-middle text-[14px] leading-[20px] text-muted-foreground">
                              {row.cells[2]}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
