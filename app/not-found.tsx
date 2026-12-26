import { permanentRedirect } from "next/navigation";

export default function NotFound() {
  permanentRedirect("https://matematicadosaber.com.br/");
}
