import { twMerge } from "tailwind-merge";
import type { Theme } from "../store/slices/tema";

interface SectionItemProps {
  text: string;
  tema: Theme;
}

export const SectionItem = (props: SectionItemProps) => {
  const teme = props.tema;
  let stile = "";

  if (teme === "ligthTheme") {
    stile = "bg-slate-600 text-white";
  } else {
    stile = "bg-slate-100 text-black";
  }

  return (
    <div
      className={twMerge("p-2.5 m-2.5 border border-amber-400 text-2xl", stile)}
    >
      {props.text}
    </div>
  );
};
