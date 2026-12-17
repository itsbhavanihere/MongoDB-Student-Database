// Run with mongosh --file student.js
async function runLab(database) {
    // Create a new collection only. Never clear an existing class database.
    if ((await database.getCollectionNames()).includes("student")) {
        throw new Error("The student collection already exists. Choose a fresh lab database.");
    }
    await database.createCollection("student");
    const student = database.getCollection("student");
    await student.createIndex({ Student_Id: 1 }, { unique: true });

    // B. Five fictional records. Store telephone numbers as strings.
    await student.insertMany([
        { Student_Id: 1, Name: "Asha Patil", Address: "Pune", contact_no: "0000000001", subjects: ["Python", "DBMS"], percentage: 82 },
        { Student_Id: 2, Name: "Ravi Shah", Address: "Nashik", contact_no: "0000000002", subjects: ["Java", "DBMS"], percentage: 65 },
        { Student_Id: 3, Name: "Neha Jain", Address: "Mumbai", contact_no: "0000000003", subjects: ["Python", "Networks"], percentage: 70 },
        { Student_Id: 4, Name: "Aman Rao", Address: "Nagpur", contact_no: "0000000004", subjects: ["Java", "Networks"], percentage: 91 },
        { Student_Id: 5, Name: "Isha Sen", Address: "Thane", contact_no: "0000000005", subjects: ["Python", "Java"], percentage: 68 }
    ]);

    // 1. Only the sixth record has hobbies.
    await student.insertOne({
        Student_Id: 6, Name: "Mira Roy", Address: "Pune", contact_no: "0000000006",
        subjects: ["Python", "DBMS"], percentage: 76, hobbies: ["Chess", "Reading"]
    });

    // 2. Display every student.
    print("All students");
    printjson(await student.find({}).sort({ Student_Id: 1 }).toArray());

    // 3. Strictly greater than 70, excluding a score of exactly 70.
    print("Students above 70%");
    printjson(await student.find({ percentage: { $gt: 70 } }).sort({ Student_Id: 1 }).toArray());

    // 4. Change only the percentage of student 5.
    await student.updateOne({ Student_Id: 5 }, { $set: { percentage: 85 } });
    print("Updated student");
    printjson(await student.findOne({ Student_Id: 5 }));

    // 5. Delete one student.
    print("Delete student 2");
    printjson(await student.deleteOne({ Student_Id: 2 }));

    // 6. Modern equivalent of the legacy save() method.
    async function save(document) {
        if (document._id === undefined) {
            return student.insertOne(document);
        }
        return student.replaceOne({ _id: document._id }, document, { upsert: true });
    }

    const record = await student.findOne({ Student_Id: 6 });
    record.hobbies.push("Painting");
    await save(record);
    print("Saved student");
    printjson(await student.findOne({ Student_Id: 6 }));
}

await runLab(db.getSiblingDB("fymca_student_lab"));
