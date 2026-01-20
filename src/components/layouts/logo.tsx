import { logoFont } from "@/src/helpers/font";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
      <h1 className={`font-semibold text-xl ${logoFont.className}`}>DraftLine</h1>
    </Link>
  );
};

export default Logo;
