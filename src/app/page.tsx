import { PortfolioWorkspace } from "@/components/portfolio/PortfolioWorkspace";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function Home() {
  return (
    <PortfolioWorkspace about={<About />} resume={<Experience />} portfolio={<SelectedWork />} contact={<Contact />} />
  );
}
