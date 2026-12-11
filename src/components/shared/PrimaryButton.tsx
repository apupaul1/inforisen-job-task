import { ArrowUpRight } from "@gravity-ui/icons";
import { Button } from "@heroui/react";

const PrimaryButton = ({ children }: { children: string | string[] }) => {
  return (
    <Button className="mt-5 rounded-lg shadow-lg shadow-accent/70 bg-[url('/btn-bg.png')] bg-cover bg-center bg-no-repeat border border-white/70">
      {children}
      <ArrowUpRight />
    </Button>
  );
};

export default PrimaryButton;
