import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// 1. Importamos createHttpLink además de las otras herramientas
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client/core';
import { ApolloProvider } from '@apollo/client/react';

// 2. Creamos el enlace HTTP explícitamente
const httpLink = createHttpLink({
  uri: 'http://localhost:3001/graphql',
});

// 3. Pasamos 'link' en lugar del atajo 'uri'
const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>,
)