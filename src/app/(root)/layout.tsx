// Layout racine minimal pour "/", qui ne fait que rediriger vers /fr/ ou /en/
export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
