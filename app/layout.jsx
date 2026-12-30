import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./style.css";

export const metadata = {
  title: "Awesome Agent Prompts",
  description:
    "Browse coding prompts by author and topic. Copy them into your coding agent.",
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
