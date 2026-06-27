import { capitalize } from 'es-toolkit/string';

import {
  PAYMENT_INTERVALS,
  SUBSCRIPTION_STATUSES,
} from '~/entities/subscription';

const paymentIntervalItems = PAYMENT_INTERVALS.map((value) => ({
  label: capitalize(value),
  value,
}));

const statusItems = SUBSCRIPTION_STATUSES.map((value) => ({
  label: capitalize(value),
  value,
}));

export { paymentIntervalItems, statusItems };
