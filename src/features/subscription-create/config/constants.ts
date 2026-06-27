import { capitalize } from 'es-toolkit/string';

import {
  PAYMENT_INTERVALS,
  SUBSCRIPTION_STATUSES,
} from '~/entities/subscription';
import { formatDate } from '~/shared/lib';

import type { CreateSubscriptionFormData } from '../model';

const paymentIntervalItems = PAYMENT_INTERVALS.map((value) => ({
  label: capitalize(value),
  value,
}));

const statusItems = SUBSCRIPTION_STATUSES.map((value) => ({
  label: capitalize(value),
  value,
}));

const defaultValues: CreateSubscriptionFormData = {
  imgUrl: null,
  title: '',
  description: '',
  price: '0.0',
  paymentInterval: 'monthly',
  status: 'active',
  paymentDate: formatDate(new Date()),
};

export { paymentIntervalItems, statusItems, defaultValues };
