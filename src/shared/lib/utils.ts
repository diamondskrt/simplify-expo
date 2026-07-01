import { format, parse } from 'date-fns';
import { toNumber } from 'es-toolkit/compat';
import { round } from 'es-toolkit/math';

const normalizePrice = (value: string) => round(toNumber(value), 2);

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const normalizeDate = (value: string) => parse(value, 'yyyy/MM/dd', new Date());

const formatDate = (date: string | number | Date) => format(date, 'yyyy/MM/dd');

export { normalizePrice, normalizeDate, formatDate, formatPrice };
