import Button from "./UI/Button";
import { TRANSALATE } from "../lib/constants";
import { useAppDispatch, useAppSelector } from "../hooks";
import { ozgort } from "../store/slices/lang";
import { menyay } from "../store/slices/tema";
import { twMerge } from "tailwind-merge";

export const Header = () => {
  const lang = useAppSelector((s) => {
    return s.lang;
  });

  const tema = useAppSelector((u) => {
    return u.tema;
  });

  const d = useAppDispatch();

  function changeLang(til: string) {
    d(ozgort(til));
  }

  function changeTema() {
    d(menyay());
  }
  return (
    <header>
      <h2
        className={twMerge(
          tema === "ligthTheme" ? "bg-slate-600 text-white" : ""
        )}
      >
        {TRANSALATE[lang].header}
      </h2>
      <div>
        <Button
          disabled={lang === "ru"}
          onClick={() => changeLang("ru")}
          variant="gok"
        >
          RU
        </Button>
        <Button
          disabled={lang === "en"}
          onClick={() => changeLang("en")}
          variant="gok"
        >
          EN
        </Button>
        <Button
          disabled={lang === "kg"}
          onClick={() => changeLang("kg")}
          variant="gok"
        >
          KG
        </Button>
        <Button onClick={changeTema} variant="kyzyl">
          {TRANSALATE[lang][tema]}
        </Button>
      </div>
    </header>
  );
};
