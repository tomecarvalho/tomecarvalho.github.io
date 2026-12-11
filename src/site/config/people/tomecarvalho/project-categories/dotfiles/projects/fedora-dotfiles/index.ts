import type { Project } from "../../../../../../../../types/data/projects/Project";
import terms from "../../../../terms";
import { Content as DescriptionEn } from "./description.en.md";
import { Content as DescriptionPt } from "./description.pt.md";

const fedoraDotfiles = {
  name: {
    en: "Fedora Dotfiles",
    pt: "Fedora Dotfiles",
  },
  description: {
    en: DescriptionEn,
    pt: DescriptionPt,
  },
  imageUrl:
    "https://upload.wikimedia.org/wikipedia/commons/4/41/Fedora_icon_(2021).svg",
  links: [
    {
      icon: "mdi:github",
      href: "https://github.com/tomecarvalho/fedora-dotfiles",
      label: terms.gitHub,
    },
  ],
} as const satisfies Project;

export default fedoraDotfiles;
