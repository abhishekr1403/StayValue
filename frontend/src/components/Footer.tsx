
import { Code2, ExternalLink } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-border bg-background/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div>
          <LinkToHome />

          <p className="mt-2 text-sm text-muted-foreground">
            Data-driven accommodation price estimates for London.
          </p>

          <p className="mt-2 text-xs text-muted-foreground">
            Built by Abhishek
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://github.com/abhishekr1403"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Code2 size={17} />
            GitHub
            <ExternalLink size={13} />
          </a>

          <a
            href="https://github.com/abhishekr1403/StayValue"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Code2 size={17} />
            Source code
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* Copyright and dataset attribution */}
      <div className="border-t border-border bg-secondary/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 text-xs leading-5 text-muted-foreground lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p>
            © {new Date().getFullYear()} StayValue.
            All rights reserved.
          </p>

          <div className="lg:text-right">
            <p>
              Data provided by{" "}
              <a
                href="https://insideairbnb.com/get-the-data/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Inside Airbnb
              </a>
              {" · "}
              Licensed under{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-foreground"
              >
                CC BY 4.0
              </a>
              .
            </p>

            <p>
              Data cleaned and processed for StayValue's machine learning model.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function LinkToHome() {
  return (
    <a
      href="/"
      className="text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-muted-foreground"
    >
      StayValue
    </a>
  );
}

export default Footer;
