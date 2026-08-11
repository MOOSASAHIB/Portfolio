import fs from "node:fs";
import path from "node:path";
import { pdf } from "@react-pdf/renderer";
import { ResumeDocument } from "../src/resume/ResumeDocument";

async function generateResume() {
  const publicDir = path.join(process.cwd(), "public");
  const outputPath = path.join(publicDir, "resume.pdf");

  fs.mkdirSync(publicDir, { recursive: true });

  const document = ResumeDocument();
  const pdfBlob = await pdf(document).toBlob();
  const arrayBuffer = await pdfBlob.arrayBuffer();

  fs.writeFileSync(outputPath, Buffer.from(arrayBuffer));
  console.log(`Resume PDF generated at ${outputPath}`);
}

generateResume().catch((error) => {
  console.error("Failed to generate resume PDF:", error);
  process.exit(1);
});
