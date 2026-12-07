import { config } from "@site.config";
import { ContentWrapper } from "@src/components/ContentWrapper";
import Link from "next/link";

export const SiteHeader: React.FC = () => (
  <header className="site-header">
    <ContentWrapper>
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo-link">
          <img
            src="/logo.svg"
            alt={config.siteMeta.title}
            width={35}
            height={35}
            className="site-header__logo-img"
          />
          <span className="site-header__logo-text">
            3-shake
            <br />
            Engineers&apos; Blogs
          </span>
        </Link>
        <div className="site-header__links">
          {config.headerLinks.map((link, i) => {
            const key = `header-link-${i}`;
            if (link.href.startsWith("/")) {
              return (
                <Link key={key} href={link.href} className="site-header__link">
                  {link.title}
                </Link>
              );
            }
            return (
              <a key={key} href={link.href} className="site-header__link">
                {link.title}
              </a>
            );
          })}
        </div>
      </div>
    </ContentWrapper>
  </header>
);
