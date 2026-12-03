// Type      : Backend Utility
// Date      : 2026-12-03
// ───────────────────────────────────────────────────────
const mongoose = require('mongoose');

/**
 * Paginates a Mongoose query with sorting, limiting, and skipping.
 * 
 * @async
 * @function paginateQuery
 * @param {import('mongoose').Model} Model - The Mongoose model to query against.
 * @param {Object} [query={}] - The Mongoose query criteria object.
 * @param {Object} [options={}] - Pagination and sorting options.
 * @param {number|string} [options.page=1] - The page number to retrieve.
 * @param {number|string} [options.limit=10] - The number of documents per page.
 * @param {Object|string} [options.sort={ createdAt: -1 }] - The sort criteria.
 * @param {Object|string} [options.projection=null] - Fields to return or omit.
 * @param {Object} [options.populate=null] - Population options for Mongoose.
 * @returns {Promise<{data: Array<Object>, total: number, page: number, limit: number, totalPages: number, hasNext: boolean, hasPrev: boolean}>}
 * @throws {Error} Throws an error if the query execution fails.
 */
async function paginateQuery(Model, query = {}, options = {}) {
  if (!Model || typeof Model.find !== 'function') {
    throw new Error('A valid Mongoose Model must be provided to paginateQuery.');
  }

  const parsedPage = Math.max(1, parseInt(options.page, 10) || 1);
  const parsedLimit = Math.max(1, parseInt(options.limit, 10) || 10);
  const skip = (parsedPage - 1) * parsedLimit;

  const sortCriteria = options.sort ?? { createdAt: -1 };
  const projection = options.projection ?? null;
  const populateOptions = options.populate ?? null;

  try {
    const countQuery = Model.countDocuments(query);
    const dataQuery = Model.find(query, projection)
      .sort(sortCriteria)
      .skip(skip)
      .limit(parsedLimit);

    if (populateOptions) {
      if (Array.isArray(populateOptions)) {
        populateOptions.forEach((pop) => dataQuery.populate(pop));
      } else {
        dataQuery.populate(populateOptions);
      }
    }

    const [total, data] = await Promise.all([
      countQuery.exec(),
      dataQuery.exec(),
    ]);

    const totalPages = Math.ceil(total / parsedLimit) || 1;
    const hasNext = parsedPage < totalPages;
    const hasPrev = parsedPage > 1;

    return {
      data,
      total,
      page: parsedPage,
      limit: parsedLimit,
      totalPages,
      hasNext,
      hasPrev,
    };
  } catch (error) {
    throw new Error(`Pagination query failed: ${error?.message || 'Unknown database error'}`);
  }
}

module.exports = {
  paginateQuery,
};
