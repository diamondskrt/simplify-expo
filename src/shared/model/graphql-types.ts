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
  description: Scalars['String']['input'];
  paymentDate: Scalars['DateTime']['input'];
  paymentInterval: PaymentInterval;
  price: Scalars['Float']['input'];
  status: SubscriptionStatus;
  title: Scalars['String']['input'];
  userId: Scalars['String']['input'];
}

export interface Mutation {
  __typename?: 'Mutation';
  createSubscription: SubscriptionModel;
  deleteUser: SubscriptionModel;
  updateSubscription: SubscriptionModel;
  updateUser: UserModel;
}

export interface MutationCreateSubscriptionArgs {
  input: CreateSubscriptionInput;
}

export interface MutationDeleteUserArgs {
  id: Scalars['String']['input'];
}

export interface MutationUpdateSubscriptionArgs {
  id: Scalars['String']['input'];
  input: UpdateSubscriptionInput;
}

export interface MutationUpdateUserArgs {
  input: UpdateUserInput;
}

/** The interval at which the subscription is billed */
export enum PaymentInterval {
  Daily = 'DAILY',
  Monthly = 'MONTHLY',
  Weekly = 'WEEKLY',
  Yearly = 'YEARLY',
}

export interface Query {
  __typename?: 'Query';
  getSubscriptionById: SubscriptionModel;
  me: UserModel;
}

export interface QueryGetSubscriptionByIdArgs {
  id: Scalars['String']['input'];
}

export interface SubscriptionModel {
  __typename?: 'SubscriptionModel';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  nextBillingDate: Scalars['DateTime']['output'];
  paymentDate: Scalars['DateTime']['output'];
  paymentInterval: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  status: Scalars['String']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['ID']['output'];
}

/** The current status of the subscription */
export enum SubscriptionStatus {
  Active = 'ACTIVE',
  Canceled = 'CANCELED',
  Expired = 'EXPIRED',
  Paused = 'PAUSED',
}

export interface UpdateSubscriptionInput {
  description?: InputMaybe<Scalars['String']['input']>;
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
  avatarUrl: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
}
