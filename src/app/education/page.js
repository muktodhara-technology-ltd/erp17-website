import DesignPage from "@/components/site/DesignPage";
import { getEducations } from "@/lib/educations-api";
import { educationPage } from "@/lib/design/education";
import { PAGES, pageMetadata } from "@/lib/design/pages";

const page = PAGES.education;

export const metadata = pageMetadata(page);

export default async function EducationPage() {
  const tutorials = await getEducations();
  return <DesignPage cur={page.cur} html={educationPage(tutorials)} where={page.file} />;
}
