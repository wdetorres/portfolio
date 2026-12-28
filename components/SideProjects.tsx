import Image from "next/image";
import { site } from "@/content/site";
import styles from "./SideProjects.module.css";

export function SideProjects() {
  return (
    <div className={styles.gallery}>
      {site.sideProjects.map(({ title, line, href, image, alternate }, i) => {
        const sizes = i < 2
          ? "(max-width: 720px) 86vw, (max-width: 1000px) 48vw, 468px"
          : "(max-width: 720px) 30vw, (max-width: 1000px) 32vw, 304px";

        return (
          <article key={href}>
            <a className={styles.project} href={href} target="_blank" rel="noreferrer" title={new URL(href).host}>
              <div className={styles.frame}>
                <Image src={image} alt="" fill sizes={sizes} quality={85} />
                {alternate && <Image className={styles.alternate} src={alternate} alt="" fill sizes={sizes} quality={85} />}
              </div>
              <div>
                <h3 className="serif">{title}</h3>
                <p>{line}</p>
              </div>
            </a>
          </article>
        );
      })}
    </div>
  );
}
