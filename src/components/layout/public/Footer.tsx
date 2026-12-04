"use client";

import { useColorScheme } from "@mui/material/styles";
import css from "@/styles/layout/public/Footer.module.css";
import lightLogo from "../../../../public/images/fci-logo-white.png";
import darkLogo from "../../../../public/images/fci-logo-darkgrey.png";
import Image from "next/image";
import { memo } from "react";

 function Footer() {
  const { mode } = useColorScheme();

  return (
    <section className={css.section}>
      <div className={css.content}>
        <div className={css.left}>
          <div className={css.fcilogo}>
            <Image
              src={mode !== "dark" ? darkLogo : lightLogo}
              alt="FCI logo"
              width={24}
              height={24}
              className="z-10"
              priority
            />
          </div>

          <div className={css.fciinfo}>
            <span>© {new Date().getFullYear()} FCI Devel.</span>
            <span>All rights reserved.</span>
          </div>
        </div>
        <div className={css.right}>
          <span>Privacy & Cookie Policy</span>
          <span>Terms & Conditions</span>
        </div>
      </div>
    </section>
  );
}
export default memo(Footer);