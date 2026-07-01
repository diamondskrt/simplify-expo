import {
  paymentIntervalItems,
  sortByItems,
  statusItems,
} from '~/entities/subscription';
import type { IQueryFilterProps } from '~/shared/ui';

const filters = [
  {
    queryKey: 'search',
    type: 'textField',
    filterProps: {
      placeholder: 'Title',
      isClearable: true,
    },
  },
  {
    queryKey: 'status',
    type: 'select',
    filterProps: {
      placeholder: 'Status',
      items: statusItems,
    },
  },
  {
    queryKey: 'paymentInterval',
    type: 'select',
    filterProps: {
      placeholder: 'Payment Interval',
      items: paymentIntervalItems,
    },
  },
  {
    queryKey: 'sortBy',
    type: 'select',
    filterProps: {
      placeholder: 'Sort By',
      items: sortByItems,
    },
  },
] satisfies IQueryFilterProps[];

export { filters };
