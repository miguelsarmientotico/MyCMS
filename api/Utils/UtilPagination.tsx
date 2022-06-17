export const buildQueyPagination = (pagination: { page: number, rows: number, search: string}) => {
    const { page, rows, search } = pagination;
    let query = `page=${page}&pageSize=${rows}&search=${search}`;
    return query;
}
