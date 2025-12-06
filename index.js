// ------------ Helper function to expand cron fields ------------
function expandField(field, min, max) {
  // If field is "*"
  if (field === "*") {
    return Array.from({ length: max - min + 1 }, (_, i) => i + min);
  }

  // If field has step like "*/15"
  if (field.startsWith("*/")) {
    const step = parseInt(field.split("/")[1]);
    let result = [];
    for (let i = min; i <= max; i += step) {
      result.push(i);
    }
    return result;
  }

  // If field has list like "1,15"
  if (field.includes(",")) {
    return field.split(",").map(n => parseInt(n));
  }

  // If field has range like "1-5"
  if (field.includes("-")) {
    let [start, end] = field.split("-").map(Number);
    let result = [];
    for (let i = start; i <= end; i++) result.push(i);
    return result;
  }

  // Otherwise it's a single number
  return [parseInt(field)];
}

// ------------ MAIN PARSER FUNCTION ------------
function parseCron(cronStr) {
  const parts = cronStr.trim().split(/\s+/);

  if (parts.length < 6) {
    console.error("Invalid cron expression");
    return;
  }

  const [minute, hour, dom, month, dow, ...commandParts] = parts;
  const command = commandParts.join(" ");

  const result = {
    "minute": expandField(minute, 0, 59),
    "hour": expandField(hour, 0, 23),
    "day of month": expandField(dom, 1, 31),
    "month": expandField(month, 1, 12),
    "day of week": expandField(dow, 0, 6),
    "command": command
  };

  return result;
}

// ------------ PRINT OUTPUT TABLE ------------
function printTable(result) {
  for (let key in result) {
    let paddedKey = key.padEnd(15);
    let value = Array.isArray(result[key]) ? result[key].join(" ") : result[key];
    console.log(`${paddedKey}${value}`);
  }
}

// ------------ RUN SCRIPT ------------
const input = "*/15 0 1,15 * 1-2 /usr/bin/find"
const parsed = parseCron(input);
printTable(parsed);
