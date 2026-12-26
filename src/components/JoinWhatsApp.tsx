import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { whatsappClick, whatsappLink } from "@/lib/whatsapp.functions";

export function JoinWhatsApp() {
  const { data: link } = useQuery({ queryKey: ["whatsapp-link"], queryFn: () => whatsappLink() });

  // Count visits that arrive from a link in one of the admin's posts.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("wa");
    if (id) whatsappClick({ data: { postId: id } }).catch(() => {});
  }, []);

  if (!link) return null;
  return (
    <section className="border-t bg-card px-4 py-10 text-center">
      <h2 className="text-xl font-semibold">Get new trips and offers first</h2>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => void whatsappClick({ data: { postId: null } }).catch(() => {})}
        className="mt-4 inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground"
      >
        Join our WhatsApp community
      </a>
    </section>
  );
}
