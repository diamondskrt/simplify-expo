import { pascalCase } from 'es-toolkit/string';

import { PAYMENT_INTERVALS, SORT_BY, SUBSCRIPTION_STATUSES } from './schemas';

const SUBSCRIPTION_MODEL_NAME = 'SubscriptionModel';

const SUBSCRIPTION_LIST_LIMIT = 10;

const paymentIntervalItems = PAYMENT_INTERVALS.map((value) => ({
  label: pascalCase(value),
  value,
}));

const statusItems = SUBSCRIPTION_STATUSES.map((value) => ({
  label: pascalCase(value),
  value,
}));

const sortByItems = SORT_BY.map((value) => ({
  label: pascalCase(value),
  value,
}));

export {
  SUBSCRIPTION_MODEL_NAME,
  SUBSCRIPTION_LIST_LIMIT,
  paymentIntervalItems,
  statusItems,
  sortByItems,
};
