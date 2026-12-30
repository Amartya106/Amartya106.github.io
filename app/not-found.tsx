import { Action, PageHead } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHead label="404" title="Nothing at this address.">The page may have moved when the site was rebuilt.</PageHead>
      <div className="shell flex gap-8"><Action href="/">Home</Action><Action href="/engineering/">Engineering</Action></div>
    </>
  );
}
