// Type      : Backend Utility
// Date      : 2026-12-10
// ───────────────────────────────────────────────────────
const mongoose = require('mongoose');

/**
 * Paginates a Mongoose query with sorting, counting, and metadata calculation.
 * 
 * @async
 * @function paginateQuery
 * @param {import('mongoose').Model} Model - The Mongoose model to query.
 * @param {import('mongoose').FilterQuery<any>} [query={}] - The Mongoose filter query object.
 * @param {Object} [options={}] - Pagination and sorting options.
 * @param {number|string} [options.page=1] - The page number to retrieve.
 * @param {number|string} [options.limit=10] - The number of items per page.
 * @param {Object|string} [options.sort={ createdAt: -1 }] - The sort criteria.
 * @param {string|string[]} [options.populate=null] - Fields to populate.
 * @param {string|string[]} [options.select=null] - Fields to select or exclude.
 * @returns {Promise<{data: Array<any>, total: number, page: number, limit: number, totalPages: number, hasNext: boolean, hasPrev: boolean}>}
 * @throws {Error} If invalid parameters are provided or database query fails.
 */
async function paginateQuery(Model, query = {}, options = {}) {
  if (!Model || typeof Model.find !== 'function') {
    throw new TypeError('A valid Mongoose Model must be provided to paginateQuery.');
  }

  const parsedPage = Math.max(1, parseInt(options.page, 10) || 1);
  const parsedLimit = Math.max(1, Math.min(100, parseInt(options.limit, 10) || 10));
  const skip = (parsedPage - 1) * parsedLimit;
  const sortCriteria = options.sort ?? { createdAt: -1 };

  try {
    const countQuery = Model.countDocuments(query);
    const dataQuery = Model.find(query)
      .skip(skip)
      .limit(parsedLimit)
      .sort(sortCriteria);

    if (options.select) {
      dataQuery.select(options.select);
    }

    if (options.populate) {
      dataQuery.populate(options.populate);
    }

    const [total, data] = await Promise.all([
      countQuery.exec(),
      dataQuery.exec()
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
      hasPrev
    };
  } catch (error) {
    throw new Error(`Pagination execution failed: ${error.message}`);
  }
}

module.exports = {
  paginateQuery
};
