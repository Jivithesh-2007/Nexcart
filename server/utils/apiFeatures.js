/**
 * API Features class for search, filter, sort, and pagination
 */
class ApiFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  /**
   * Search products by name or description
   */
  search() {
    const keyword = this.queryString.keyword
      ? {
          $or: [
            { name: { $regex: this.queryString.keyword, $options: 'i' } },
            { description: { $regex: this.queryString.keyword, $options: 'i' } },
          ],
        }
      : {};

    this.query = this.query.find({ ...keyword });
    return this;
  }

  /**
   * Filter products by category, price range, rating
   */
  filter() {
    const queryCopy = { ...this.queryString };

    // Remove fields that are not filters
    const removeFields = ['keyword', 'page', 'limit', 'sort'];
    removeFields.forEach((field) => delete queryCopy[field]);

    // Handle price range filter
    if (queryCopy.minPrice || queryCopy.maxPrice) {
      const priceFilter = {};
      if (queryCopy.minPrice) {
        priceFilter.$gte = Number(queryCopy.minPrice);
        delete queryCopy.minPrice;
      }
      if (queryCopy.maxPrice) {
        priceFilter.$lte = Number(queryCopy.maxPrice);
        delete queryCopy.maxPrice;
      }
      queryCopy.price = priceFilter;
    }

    // Handle rating filter
    if (queryCopy.minRating) {
      queryCopy.ratings = { $gte: Number(queryCopy.minRating) };
      delete queryCopy.minRating;
    }

    // Convert query string to MongoDB operators
    let queryStr = JSON.stringify(queryCopy);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  /**
   * Sort products
   */
  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      // Default sort by creation date (newest first)
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  /**
   * Paginate results
   */
  paginate() {
    const page = Number(this.queryString.page) || 1;
    const limit = Number(this.queryString.limit) || 12;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

export default ApiFeatures;
