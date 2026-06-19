import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: 'http://localhost:8080/graphql',
  documents: ['src/**/*.gql'],
  generates: {
    'src/': {
      preset: 'near-operation-file',
      presetConfig: {
        extension: '.generated.ts',
        folder: '__generated__',
      },
      plugins: ['typescript-operations', 'typed-document-node'],
    },
    'src/shared/model/types.ts': {
      plugins: ['typescript'],
    },
  },
  config: {
    scalars: {
      Datetime: 'Date',
      Date: 'Date',
      UUID: 'string',
      JSON: 'JSON',
    },
  },
};
export default config;
