import { parse } from 'date-fns';
import { toNumber } from 'es-toolkit/compat';
import { round } from 'es-toolkit/math';

const normalizePrice = (value: string) => round(toNumber(value), 2);

const normalizeDate = (value: string) => parse(value, 'yyyy/MM/dd', new Date());

export { normalizePrice, normalizeDate };
