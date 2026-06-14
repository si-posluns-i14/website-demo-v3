import { contact } from "@/content.config";

export default function Contact() {
  return (
    <div className="py-12">
      <p className="text-lg text-ink/80">
        {contact.lead}{" "}
        <a
          href={`mailto:${contact.email}`}
          className="font-medium text-accent hover:underline"
        >
          {contact.email}
        </a>
      </p>
    </div>
  );
}
