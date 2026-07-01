export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export interface Scalars {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  Date: { input: Date; output: Date };
  DateTime: { input: unknown; output: unknown };
  JSON: { input: JSON; output: JSON };
  UUID: { input: string; output: string };
}

export interface CreateSubscriptionInput {
  description?: InputMaybe<Scalars['String']['input']>;
  imgUrl?: InputMaybe<Scalars['String']['input']>;
  paymentDate: Scalars['DateTime']['input'];
  paymentInterval: PaymentInterval;
  price: Scalars['Float']['input'];
  status: SubscriptionStatus;
  title: Scalars['String']['input'];
}

export interface CursorPaginationOptionsInput {
  after?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  paymentInterval?: InputMaybe<PaymentInterval>;
  search?: InputMaybe<Scalars['String']['input']>;
  sortBy?: InputMaybe<SortBy>;
  sortOrder?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<SubscriptionStatus>;
}

export interface Mutation {
  __typename?: 'Mutation';
  createSubscription: SubscriptionModel;
  deleteSubscription: SubscriptionModel;
  deleteUser: UserModel;
  updateSubscription: SubscriptionModel;
  updateUser: UserModel;
}

export interface MutationCreateSubscriptionArgs {
  input: CreateSubscriptionInput;
}

export interface MutationDeleteSubscriptionArgs {
  id: Scalars['UUID']['input'];
}

export interface MutationUpdateSubscriptionArgs {
  id: Scalars['UUID']['input'];
  input: UpdateSubscriptionInput;
}

export interface MutationUpdateUserArgs {
  input: UpdateUserInput;
}

export interface PaginatedSubscriptionModel {
  __typename?: 'PaginatedSubscriptionModel';
  data: SubscriptionModel[];
  hasNextPage: Scalars['Boolean']['output'];
  nextCursor?: Maybe<Scalars['String']['output']>;
  totalCount: Scalars['Float']['output'];
}

/** The interval at which the subscription is billed */
export enum PaymentInterval {
  Daily = 'daily',
  Monthly = 'monthly',
  Weekly = 'weekly',
  Yearly = 'yearly',
}

export interface Query {
  __typename?: 'Query';
  getAllSubscriptions: PaginatedSubscriptionModel;
  getSubscriptionById: SubscriptionModel;
  me: UserModel;
}

export interface QueryGetAllSubscriptionsArgs {
  options?: InputMaybe<CursorPaginationOptionsInput>;
}

export interface QueryGetSubscriptionByIdArgs {
  id: Scalars['UUID']['input'];
}

/** The sortBy at which the subscription is sorted */
export enum SortBy {
  CreatedAt = 'createdAt',
  Price = 'price',
  Title = 'title',
}

export interface SubscriptionModel {
  __typename?: 'SubscriptionModel';
  createdAt: Scalars['Date']['output'];
  description: Scalars['String']['output'];
  id: Scalars['UUID']['output'];
  imgUrl?: Maybe<Scalars['String']['output']>;
  nextBillingDate?: Maybe<Scalars['Date']['output']>;
  paymentDate: Scalars['Date']['output'];
  paymentInterval: PaymentInterval;
  price: Scalars['Float']['output'];
  status: SubscriptionStatus;
  title: Scalars['String']['output'];
  updatedAt: Scalars['Date']['output'];
  userId: Scalars['UUID']['output'];
}

/** The current status of the subscription */
export enum SubscriptionStatus {
  Active = 'active',
  Canceled = 'canceled',
  Expired = 'expired',
  Paused = 'paused',
}

export interface UpdateSubscriptionInput {
  description?: InputMaybe<Scalars['String']['input']>;
  imgUrl?: InputMaybe<Scalars['String']['input']>;
  paymentDate?: InputMaybe<Scalars['DateTime']['input']>;
  paymentInterval?: InputMaybe<PaymentInterval>;
  price?: InputMaybe<Scalars['Float']['input']>;
  status?: InputMaybe<SubscriptionStatus>;
  title?: InputMaybe<Scalars['String']['input']>;
}

export interface UpdateUserInput {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
}

export interface UserModel {
  __typename?: 'UserModel';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['UUID']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
}
