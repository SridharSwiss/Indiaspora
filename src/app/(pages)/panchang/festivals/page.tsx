import Page, { generateMetadata as meta } from "@/components/routes/PanchangSectionPage";

// Static folder (no [param] route): Hostinger cannot serve chunk files whose path has both "(pages)" and brackets.
const params = Promise.resolve({ section: "festivals" });
export const generateMetadata = () => meta({ params });
export default function Route() { return <Page params={params} />; }
