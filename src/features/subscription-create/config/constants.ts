import { formatDate } from '~/shared/lib';

import type { CreateSubscriptionFormData } from '../model';

const defaultValues: CreateSubscriptionFormData = {
  imgUrl: null,
  title: '',
  description: '',
  price: '0',
  paymentInterval: 'monthly',
  status: 'active',
  paymentDate: formatDate(new Date()),
};

export { defaultValues };
