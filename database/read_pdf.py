
from pypdf import PdfReader

file_path = "database/source_files/Common Courses Time Table Fall 2026.PDF"
output_file = "database/pdf_report.txt"

reader = PdfReader(file_path)

with open(output_file, "w", encoding="utf-8") as report:
    report.write(f"Total PDF Pages: {len(reader.pages)}\n")

    for page_number, page in enumerate(reader.pages, start=1):
        text = page.extract_text() or ""

        report.write("\n" + "=" * 60 + "\n")
        report.write(f"PAGE {page_number}\n")
        report.write("=" * 60 + "\n")
        report.write(text)
        report.write("\n")

print("PDF text extracted successfully!")
print("Output file:", output_file)
