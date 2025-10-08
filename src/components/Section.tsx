import { SectionItem } from "./SectionItem";
import { TRANSALATE } from "../lib/constants";
import { useAppSelector } from "../hooks";
const Section = () => {
  const lang = useAppSelector((d) => {
    return d.lang;
  });
  const tema = useAppSelector((d) => {
    return d.tema;
  });
  return (
    <main>
      <SectionItem text={TRANSALATE[lang].sectionOne} tema={tema} />
    </main>
  );
};

export default Section;
