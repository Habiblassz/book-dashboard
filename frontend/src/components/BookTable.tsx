import {
	Table,
	Thead,
	Tbody,
	Tr,
	Th,
	Td,
	IconButton,
	Box,
	Spinner,
	Center,
	Text,
} from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons"; // Note: Ensure you have icons installed or use text
import { useQuery, useMutation } from "@apollo/client";
import { GET_BOOKS, DELETE_BOOK } from "../graphql/queries";

interface Book {
	id: number;
	name: string;
	description: string;
}

interface BookTableProps {
	onEdit: (book: Book) => void;
}

export const BookTable = ({ onEdit }: BookTableProps) => {
	const { loading, error, data } = useQuery(GET_BOOKS);
	const [deleteBook] = useMutation(DELETE_BOOK, {
		refetchQueries: [{ query: GET_BOOKS }],
	});

	if (loading)
		return (
			<Center p={10}>
				<Spinner />
			</Center>
		);
	if (error) return <Text color="red.500">Error: {error.message}</Text>;

	return (
		<Box overflowX="auto" borderWidth="1px" borderRadius="lg">
			<Table variant="simple">
				<Thead>
					<Tr>
						<Th>Name</Th>
						<Th>Description</Th>
						<Th isNumeric>Actions</Th>
					</Tr>
				</Thead>
				<Tbody>
					{data.books.map((book: Book) => (
						<Tr key={book.id}>
							<Td fontWeight="bold">{book.name}</Td>
							<Td>{book.description}</Td>
							<Td isNumeric>
								<IconButton
									aria-label="Edit"
									icon={<EditIcon />} // If icons fail, replace with text "Edit"
									size="sm"
									mr={2}
									onClick={() => onEdit(book)}
								/>
								<IconButton
									aria-label="Delete"
									icon={<DeleteIcon />} // If icons fail, replace with text "Del"
									size="sm"
									colorScheme="red"
									onClick={() => {
										if (confirm("Are you sure?")) {
											deleteBook({ variables: { id: book.id } });
										}
									}}
								/>
							</Td>
						</Tr>
					))}
				</Tbody>
			</Table>
		</Box>
	);
};
