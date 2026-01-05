import { Button } from "@chakra-ui/react";
import { useAuth0 } from "@auth0/auth0-react";

export const LoginButton = () => {
	const { loginWithRedirect } = useAuth0();

	return (
		<Button colorScheme="blue" onClick={() => loginWithRedirect()}>
			Log In
		</Button>
	);
};
