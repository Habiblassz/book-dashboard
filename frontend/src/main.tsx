import React, { useMemo } from "react";
import ReactDOM from "react-dom/client";
import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";
import { ChakraProvider } from "@chakra-ui/react";
import {
	ApolloClient,
	InMemoryCache,
	ApolloProvider,
	createHttpLink,
} from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import App from "./App.tsx";

// 1. Create a component that wraps the Apollo Provider
// This allows us to use the `useAuth0` hook to get the token
const AuthorizedApolloProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const { getAccessTokenSilently, isAuthenticated } = useAuth0();

	// We use useMemo to recreate the client only when auth state changes.
	// This setup intercepts every GraphQL request to inject the Authorization header
	// if the user is logged in.

	const client = useMemo(() => {
		const httpLink = createHttpLink({
			uri: import.meta.env.VITE_API_URL || "http://localhost:3000/graphql",
		});

		const authLink = setContext(async (_, { headers }) => {
			if (!isAuthenticated) return { headers };

			try {
				const token = await getAccessTokenSilently({
					authorizationParams: {
						audience: import.meta.env.VITE_AUTH0_AUDIENCE,
					},
				});
				return {
					headers: {
						...headers,
						authorization: token ? `Bearer ${token}` : "",
					},
				};
			} catch (e) {
				console.error("Auth Token Error", e);
				return { headers };
			}
		});

		return new ApolloClient({
			link: authLink.concat(httpLink),
			cache: new InMemoryCache(),
		});
	}, [getAccessTokenSilently, isAuthenticated]);

	return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

ReactDOM.createRoot(document.getElementById("root")!).render(
	<React.StrictMode>
		<Auth0Provider
			domain={import.meta.env.VITE_AUTH0_DOMAIN}
			clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
			authorizationParams={{
				redirect_uri: window.location.origin,
				audience: import.meta.env.VITE_AUTH0_AUDIENCE,
			}}>
			<ChakraProvider>
				<AuthorizedApolloProvider>
					<App />
				</AuthorizedApolloProvider>
			</ChakraProvider>
		</Auth0Provider>
	</React.StrictMode>
);
