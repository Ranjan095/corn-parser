# Cron Expression Parser (Node.js)

This is a simple Node.js script that parses a cron expression and prints the
expanded values for each time field (minute, hour, day of month, month, day of week)
along with the command. All parsing logic is written manually without using any external libraries.

---

## 🚀 How to Run

1. Make sure Node.js is installed (`node -v` to check).
2. Open a terminal inside the project folder.
3. Run the script:

node index.js

---

## 🔄 Changing the Cron Expression

To test a different cron expression:

1. Open index.js
2. Go to line 69 where the input is defined:

const input = "*/15 0 1,15 * 1-2 /usr/bin/find"

3. Replace the string with any cron expression you want.
4. Save the file and run again.

### Example:

const input = "0 12 * * 1-5 /usr/bin/backup"

---

## 📄 Example Output

For the default input:

*/15 0 1,15 * 1-2 /usr/bin/find


**The script prints:**

| Field          | Expanded Values                            |
|----------------|---------------------------------------------|
| minute         | 0 15 30 45                                  |
| hour           | 0                                           |
| day of month   | 1 15                                        |
| month          | 1 2 3 4 5 6 7 8 9 10 11 12                  |
| day of week    | 1 2                                         |
| command        | /usr/bin/find                               |


---
