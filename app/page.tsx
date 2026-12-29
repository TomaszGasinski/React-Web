// Strona startowa pod adresem "/" — docelowo przekieruje na /lista-1.

import {redirect} from "next/navigation";

export default function Home() {
  redirect("/lista-1");
}
