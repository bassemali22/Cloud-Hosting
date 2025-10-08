import Image from "next/image";
import CloudeImage from "../../../../public/cloud-hosting.png";
import { TiTick } from "react-icons/ti";
import Styles from "./hero.module.css";
const Hero = () => {
  return (
    <div className={Styles.hero}>
      <div className={Styles.heroLeft}>
        <h1 className={Styles.title}>Cloud Hosting</h1>
        <p className={Styles.desc}>
          The best web hosting soluution for your online success{" "}
        </p>
        <div className={Styles.services}>
          <div className={Styles.serviceItems}>
            <TiTick /> Easy to use control panel
          </div>
          <div className={Styles.serviceItems}>
            <TiTick /> Secure Hosting
          </div>
          <div className={Styles.serviceItems}>
            <TiTick />
            Website Maintenance
          </div>
        </div>
      </div>
      <div>
        <Image src={CloudeImage} alt="Cloude" width={500} height={500} />
      </div>
    </div>
  );
};

export default Hero;
