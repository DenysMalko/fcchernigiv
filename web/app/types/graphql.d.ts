declare module '*.gql' {
    import type { DocumentNode } from 'graphql';
    const doc: DocumentNode;
    export default doc;
}

declare module '*.graphql' {
    import type { DocumentNode } from 'graphql';
    const doc: DocumentNode;
    export default doc;
}
