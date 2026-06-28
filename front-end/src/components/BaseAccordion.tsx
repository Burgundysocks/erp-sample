import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from '@mui/material';
import { ReactNode, SyntheticEvent, useState } from 'react';

interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
}

interface BaseAccordionProps {
  items: AccordionItem[];
  expanded?: string | false;
  onChange: (id: string | false) => void;
  allowMultiple?: boolean;
}

export default function BaseAccordion({
  items,
  expanded,
  onChange,
  allowMultiple = false,
}: BaseAccordionProps) {
  const [multiExpanded, setMultiExpanded] = useState<string[]>([]);

  const handleChange = (id: string) => (_: SyntheticEvent, isExpanded: boolean) => {
    if (allowMultiple) {
      const next = isExpanded
        ? [...multiExpanded, id]
        : multiExpanded.filter((k) => k !== id);
      setMultiExpanded(next);
      onChange(next.length > 0 ? next[next.length - 1] : false);
    } else {
      onChange(isExpanded ? id : false);
    }
  };

  return (
    <>
      {items.map((item) => {
        const isExpanded = allowMultiple
          ? multiExpanded.includes(item.id)
          : expanded === item.id;
        return (
          <Accordion
            key={item.id}
            expanded={isExpanded}
            onChange={handleChange(item.id)}
            disabled={item.disabled}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography sx={{ fontWeight: 500 }}>{item.title}</Typography>
            </AccordionSummary>
            <AccordionDetails>{item.content}</AccordionDetails>
          </Accordion>
        );
      })}
    </>
  );
}
