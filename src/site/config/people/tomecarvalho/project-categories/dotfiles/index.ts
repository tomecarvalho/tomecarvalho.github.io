import type { ProjectCategory } from "../../../../../../types/data/projects/ProjectCategory";
import fedoraDotfiles from "./projects/fedora-dotfiles";

const dotfiles = {
  id: "dotfiles",
  name: { en: "Dotfiles", pt: "Dotfiles (ficheiros de configuração)" },
  icon: "mdi:file-cog",
  projects: [fedoraDotfiles],
} as const satisfies ProjectCategory;

export default dotfiles;
