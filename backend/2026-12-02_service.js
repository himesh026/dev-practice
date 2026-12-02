// Type      : Backend Utility
// Date      : 2026-12-02
// ───────────────────────────────────────────────────────
const fs = require('node:fs');
const readline = require('node:readline');

/**
 * Validates a single CSV record against basic business rules.
 * @param {Object} row - The parsed CSV row object.
 * @returns {Array<string>} An array of error messages, empty if valid.
 */
function validateRow(row) {
  const errors = [];
  if (!row.email || !row.email.includes('@')) {
    errors.push('Invalid or missing email');
  }
  if (!row.name || row.name.trim().length === 0) {
    errors.push('Missing name');
  }
  return errors;
}

/**
 * Simulates batch insertion into a database.
 * @param {Array<Object>} batch - Array of validated row objects.
 * @returns {Promise<void>}
 */
async function insertBatchToDatabase(batch) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 50);
  });
}

/**
 * Parses a CSV file, validates rows, batches inserts, and reports metrics.
 * @param {string} filePath - Path to the CSV file.
 * @param {number} [batchSize=100] - Number of records per database insert batch.
 * @returns {Promise<{totalRows: number, successCount: number, failureCount: number, errors: Array<{row: number, errors: string[]}>}>}
 */
async function importCsvToDatabase(filePath, batchSize = 100) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const fileStream = fs.createReadStream(filePath, { encoding: 'utf8' });
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  let headers = [];
  let rowNumber = 0;
  let totalRows = 0;
  let successCount = 0;
  let failureCount = 0;
  const errorLog = [];
  let currentBatch = [];

  for await (const line of rl) {
    rowNumber++;
    if (!line.trim()) continue;

    const values = line.split(',').map((val) => val.trim());

    if (rowNumber === 1) {
      headers = values;
      continue;
    }

    totalRows++;
    const rowObj = headers.reduce((acc, header, index) => {
      acc[header] = values[index] ?? '';
      return acc;
    }, {});

    const validationErrors = validateRow(rowObj);
    if (validationErrors.length > 0) {
      failureCount++;
      errorLog.push({ row: rowNumber, errors: validationErrors });
      continue;
    }

    currentBatch.push(rowObj);
    if (currentBatch.length >= batchSize) {
      try {
        await insertBatchToDatabase(currentBatch);
        successCount += currentBatch.length;
      } catch (err) {
        failureCount += currentBatch.length;
        errorLog.push({ row: rowNumber, errors: [err.message] });
      }
      currentBatch = [];
    }
  }

  if (currentBatch.length > 0) {
    try {
      await insertBatchToDatabase(currentBatch);
      successCount += currentBatch.length;
    } catch (err) {
      failureCount += currentBatch.length;
      errorLog.push({ row: rowNumber, errors: [err.message] });
    }
  }

  return {
    totalRows,
    successCount,
    failureCount,
    errors: errorLog
  };
}

module.exports = {
  validateRow,
  importCsvToDatabase
};
