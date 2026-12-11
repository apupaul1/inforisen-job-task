import { Chip } from "@heroui/react";
import React from "react";

const TextStat = ({ children }: {children: string}) => {
  return (
    <Chip
      className="text-xs border rounded-lg border-[#8F542E] bg-[#231F20] text-accent font-sans font-semibold px-3"
      variant="tertiary"
    >
      {children}
    </Chip>
  );
};

export default TextStat;
