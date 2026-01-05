import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import {
	Box,
	Container,
	Flex,
	Heading,
	Button,
	Text,
	Center,
	Spinner,
	useDisclosure,
} from "@chakra-ui/react";
import { LoginButton } from "./components/LoginButton";
import { LogoutButton } from "./components/LogoutButton";
import { BookTable } from "./components/BookTable";
import { BookForm } from "./components/BookForm";

function App() {
	const { isAuthenticated, isLoading, user } = useAuth0();
	const { isOpen, onOpen, onClose } = useDisclosure();
	const [editingBook, setEditingBook] = useState<{
		id: number;
		name: string;
		description: string;
	} | null>(null);

	if (isLoading)
		return (
			<Center h="100vh">
				<Spinner size="xl" />
			</Center>
		);

	if (!isAuthenticated) {
		return (
			<Center h="100vh" flexDirection="column" gap={4}>
				<Heading>Book Dashboard</Heading>
				<Text>Please log in to manage your library.</Text>
				<LoginButton />
			</Center>
		);
	}

	const handleCreate = () => {
		setEditingBook(null);
		onOpen();
	};

	const handleEdit = (book: any) => {
		setEditingBook(book);
		onOpen();
	};

	return (
		<Box minH="100vh" bg="gray.50">
			<Box bg="white" shadow="sm" py={4} px={8} mb={8}>
				<Flex
					justify="space-between"
					align="center"
					maxW="container.xl"
					mx="auto">
					<Heading size="md">Library Admin</Heading>
					<Flex align="center" gap={4}>
						<Text fontSize="sm" color="gray.600">
							{user?.email}
						</Text>
						<LogoutButton />
					</Flex>
				</Flex>
			</Box>

			<Container maxW="container.xl">
				<Flex justify="space-between" align="center" mb={6}>
					<Heading size="lg">My Books</Heading>
					<Button colorScheme="blue" onClick={handleCreate}>
						+ Add Book
					</Button>
				</Flex>

				<BookTable onEdit={handleEdit} />

				<BookForm isOpen={isOpen} onClose={onClose} bookToEdit={editingBook} />
			</Container>
		</Box>
	);
}

export default App;
