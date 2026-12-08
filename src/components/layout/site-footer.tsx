import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="py-6 text-sm text-muted-foreground">
        {siteConfig.name}
      </Container>
    </footer>
  );
}
