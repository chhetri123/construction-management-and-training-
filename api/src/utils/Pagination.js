class Pagination {
  constructor(model, queryParams) {
    this.model = model;
    this.queryParams = queryParams;
    this.query = {};
    this.populateOptions = null;
    this.selectOptions = null;
    this.sortBy = queryParams.sortBy || "createdAt";
    this.sortOrder = queryParams.sortOrder === "asc" ? 1 : -1;
    this.page = parseInt(queryParams.page) || 1;
    this.limit = parseInt(queryParams.limit) || 10;
    this.skip = (this.page - 1) * this.limit;
  }
  addFilters(fields = []) {
    const search = this.queryParams.search;

    if (search) {
      const orQuery = fields.map((field) => ({
        [field]: { $regex: search, $options: "i" },
      }));

      this.query = {
        ...this.query,
        $or: orQuery,
      };
    }

    return this;
  }

  addSearch(searchField = null) {
    if (this.queryParams.search && searchField) {
      this.query[searchField] = {
        $regex: this.queryParams.search,
        $options: "i",
      };
    }
    return this;
  }

  addPopulate(populateOptions) {
    this.populateOptions = populateOptions;
    return this;
  }

  addSelect(selectOptions) {
    this.selectOptions = selectOptions;
    return this;
  }

  async exec() {
    let docsQuery = this.model
      .find(this.query)
      .sort({ [this.sortBy]: this.sortOrder })
      .skip(this.skip)
      .limit(this.limit);

    // Add select if specified
    if (this.selectOptions) {
      docsQuery = docsQuery.select(this.selectOptions);
    }

    // Add populate if specified
    if (this.populateOptions) {
      docsQuery = docsQuery.populate(this.populateOptions);
    }

    const docs = await docsQuery;
    const totalDocs = await this.model.countDocuments(this.query);
    const totalPages = Math.ceil(totalDocs / this.limit);

    return {
      data: docs,
      pagination: {
        page: this.page,
        limit: this.limit,
        totalDocs,
        totalPages,
        hasNextPage: this.page < totalPages,
        hasPrevPage: this.page > 1,
        nextPage: this.page < totalPages ? this.page + 1 : null,
        prevPage: this.page > 1 ? this.page - 1 : null,
      },
    };
  }
}

module.exports = Pagination;
