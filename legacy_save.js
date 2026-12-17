// Optional demonstration for the legacy mongo shell only.
// Run after student.js, using the same database.
var lab = db.getSiblingDB("fymca_student_lab");
var record = lab.student.findOne({ Student_Id: 6 });
if (!record) {
    throw new Error("Run the main lab first.");
}
// Retain the original _id so save() replaces this document.
record.percentage = 79;
lab.student.save(record);
printjson(lab.student.findOne({ Student_Id: 6 }));
