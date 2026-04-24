function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Jobs");
  const data = sheet.getDataRange().getValues();
  const headers = data.shift(); 

  const jobs = data.map(row => {
    let obj = {};
    headers.forEach((header, i) => {
      obj[header] = row[i];
    });
    return obj;
  });

  return ContentService
    .createTextOutput(JSON.stringify(jobs))
    .setMimeType(ContentService.MimeType.JSON);
}


function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Workers");
    const params = e.parameter;
    
    if (!params.Name || !params.Phone || !params.Skill) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "error", message: "Missing required fields: Name, Phone, and Skill." }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const newRow = [
      params.Name,
      params.Phone,
      params.Skill,
      params.Village || "Unknown",
      "5.0",
      "Available"
    ];

    sheet.appendRow(newRow);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", message: "Worker registered successfully!" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: "Server-side error: " + error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
