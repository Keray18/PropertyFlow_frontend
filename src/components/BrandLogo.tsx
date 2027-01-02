import Image from "next/image";
import logo from "../../public/logo.png";

export function BrandLogo({ height = 36 }: { height?: number }) {
  return (
    <Image
      src={logo}
      alt="Bravik AI"
      priority
      style={{ height, width: "auto" }}
    />
  );
}
