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

export interface Mutation {
  __typename?: 'Mutation';
  deleteUser: UserModel;
  updateUser: UserModel;
}

export interface MutationUpdateUserArgs {
  input: UpdateUserInput;
}

export interface Query {
  __typename?: 'Query';
  me: UserModel;
}

export interface UpdateUserInput {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
}

export interface UserModel {
  __typename?: 'UserModel';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['UUID']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
}
