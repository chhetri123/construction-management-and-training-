"use client";

import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import { FAQ } from "@/types/cms.types";

interface FAQClientProps {
  faqsData: FAQ[];
}

const FAQClient = ({ faqsData }: FAQClientProps) => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <div className="max-w-4xl mx-auto flex flex-col w-full">
      {faqsData.map((faq, index) => {
        const panelId = `panel${index}`;
        return (
          <Accordion
            key={index}
            expanded={expanded === panelId}
            onChange={handleChange(panelId)}
            sx={{
              marginBottom: {
                xs: "2.5rem",
                md: "1rem",
              },
              boxShadow: "none",
              borderRadius: "0.5rem !important",
              "&:before": {
                display: "none",
              },
              "&.Mui-expanded": {
                margin: "0 0 1rem 0",
              },
            }}
          >
            <AccordionSummary
              expandIcon={
                expanded === panelId ? (
                  <MinusIcon className="w-5 h-5 text-primary" />
                ) : (
                  <PlusIcon className="w-5 h-5 text-primary" />
                )
              }
              sx={{
                padding: "0rem 1.5rem",
                "& .MuiAccordionSummary-content": {
                  margin: "0",
                },
              }}
            >
              <h3 className="text-sm md:text-base font-medium text-[#444444]">
                {index + 1}. {faq.question}
              </h3>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                padding: {
                  xs: "0rem 1.5rem",
                  md: "0rem 4rem 0 2.5rem",
                },
              }}
            >
              <div
                className="text-[#64748B] leading-relaxed text-sm"
                dangerouslySetInnerHTML={{ __html: faq.answer }}
              />
            </AccordionDetails>
          </Accordion>
        );
      })}
    </div>
  );
};

export default FAQClient;
