# MongoDB student database

## A. MongoDB and installation

MongoDB is a document-oriented NoSQL database. A database contains collections, and each collection holds BSON documents made up of fields and values. MongoDB assigns each document a unique `_id` if the application does not provide one. The lab also uses a unique student number, `Student_Id`.

A document can hold arrays such as a list of subjects. Documents in the same collection can have different fields. For example, the sixth student has a hobbies list while the first five do not.

### Install on Windows

1. Download the [MongoDB Community Server MSI](https://www.mongodb.com/try/download/community) and run the installer. Select Complete and choose to run MongoDB as a Windows service.
2. Install [MongoDB Shell](https://www.mongodb.com/try/download/shell) separately. Add the folder containing mongosh.exe to PATH if needed, then open a new terminal.
3. Run `mongosh --eval "db.runCommand({ ping: 1 })"`. A response containing `ok: 1` confirms the local server is reachable.

See the [Windows installation guide](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/).

## B. Student collection

From the folder containing [student.js](student.js), run:

```sh
mongosh --file student.js
```

The script creates the student collection in fymca_student_lab and inserts five fictional records. It stops if the collection already exists. For another run, change the database name on the last line to a new lab name.

| Task | Operation | Expected result |
| --- | --- | --- |
| 1 | Insert a document with hobbies | Student 6 has Chess and Reading. |
| 2 | Display all documents | Six students appear in ID order. |
| 3 | Find percentages above 70 | IDs 1, 4 and 6 qualify. ID 3 has exactly 70 and is excluded. |
| 4 | Update student 5 | The percentage changes from 68 to 85. |
| 5 | Delete student 2 | One document is deleted and five remain. |
| 6 | Save student 6 | Painting is added to the hobbies. Five documents remain. |

### How save() works

The [legacy example](legacy_save.js) calls `lab.student.save(record)` in the old mongo shell. It retains the original ID and changes the percentage of student 6 to 79. Run it separately only if using that shell.

The main script implements the same behavior with a helper in mongosh. Without an ID it uses insertOne. With an ID it uses [replaceOne](https://www.mongodb.com/docs/manual/reference/method/db.collection.replaceOne/) with upsert enabled. A matching document is replaced, or a new one is inserted if no match exists. The script reads the full record before replacing it so the other fields are preserved.
