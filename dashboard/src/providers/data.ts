import { DataProvider, BaseRecord, GetListParams, GetListResponse } from "@refinedev/core";
import { MOCK_SUBJECTS } from "@/constants/mock-subjects";
import { Subject } from "@/types";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource, filters }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== 'subjects') {
      return {
        data: [],
        total: 0,
      };
    }

    let filteredData = [...MOCK_SUBJECTS];

    if (filters) {
      filters.forEach((filter) => {
        if ("field" in filter && filter.value) {
          const { field, value } = filter;
          const searchVal = String(value).toLowerCase();
          filteredData = filteredData.filter((item) => {
            const fieldValue = (item as Record<string, unknown>)[field] ?? (item as Record<string, unknown>)[field.toLowerCase()];
            return String(fieldValue ?? "").toLowerCase().includes(searchVal);
          });
        }
      });
    }

    return {
      data: filteredData as unknown as TData[],
      total: filteredData.length,
    };
  },
  getOne: async () => { throw new Error('This function is not present in mock provider') },
  create: async () => { throw new Error('This function is not present in mock provider') },
  update: async () => { throw new Error('This function is not present in mock provider') },
  deleteOne: async () => { throw new Error('This function is not present in mock provider') },
  getApiUrl: () => '',
};