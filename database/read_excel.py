
import pandas as pd

file_path = "database/source_files/All_Subjects_allocation_CS_Fall_2026 (v.1.0) -.xlsx"

excel = pd.ExcelFile(file_path)

output_file = "database/excel_report.txt"

with open(output_file, "w", encoding="utf-8") as report:

    for sheet in excel.sheet_names:

        df = pd.read_excel(
            file_path,
            sheet_name=sheet,
            header=None
        )

        report.write("\n" + "=" * 70 + "\n")
        report.write("SHEET: " + sheet + "\n")
        report.write("=" * 70 + "\n")

        report.write(f"\nRows: {df.shape[0]}\n")
        report.write(f"Columns: {df.shape[1]}\n")

        report.write("\nCOMPLETE SHEET DATA:\n")
        report.write(df.to_string(index=True, header=False))
        report.write("\n\n")

print("All Excel sheets saved successfully!")
print("Output file: database/excel_report.txt")

