import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ApolloLink, InMemoryCache } from '@apollo/client/core';
import { HttpLink } from '@apollo/client/link/http';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { OperationTypeNode } from 'graphql';
import { createClient } from 'graphql-ws';
import { provideApollo } from 'apollo-angular';

const httpUri = 'http://localhost:5000/graphql';
const wsUri = 'ws://localhost:5000/graphql';

export function provideGraphql(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideApollo(() => createApollo())
  ]);
}

function createApollo() {
  const httpLink = new HttpLink({ uri: httpUri });
  const wsLink = new GraphQLWsLink(createClient({ url: wsUri }));

  const link = ApolloLink.split(
    ({ operationType }) => operationType === OperationTypeNode.SUBSCRIPTION,
    wsLink,
    httpLink
  );

  return {
    link,
    cache: new InMemoryCache()
  };
}
