import { useState, useEffect } from "react";
import {
	Modal,
	ModalOverlay,
	ModalContent,
	ModalHeader,
	ModalBody,
	ModalCloseButton,
	FormControl,
	FormLabel,
	Input,
	Textarea,
	Button,
	VStack,
	useToast,
} from "@chakra-ui/react";
import { useMutation } from "@apollo/client";
import { CREATE_BOOK, UPDATE_BOOK, GET_BOOKS } from "../graphql/queries";

interface BookFormProps {
	isOpen: boolean;
	onClose: () => void;
	bookToEdit?: { id: number; name: string; description: string } | null;
}

export const BookForm = ({ isOpen, onClose, bookToEdit }: BookFormProps) => {
	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const toast = useToast();

	const [createBook, { loading: creating }] = useMutation(CREATE_BOOK, {
		refetchQueries: [{ query: GET_BOOKS }],
		onCompleted: () => handleSuccess("Book created successfully"),
	});

	const [updateBook, { loading: updating }] = useMutation(UPDATE_BOOK, {
		refetchQueries: [{ query: GET_BOOKS }],
		onCompleted: () => handleSuccess("Book updated successfully"),
	});

	useEffect(() => {
		if (bookToEdit) {
			setName(bookToEdit.name);
			setDescription(bookToEdit.description);
		} else {
			setName("");
			setDescription("");
		}
	}, [bookToEdit, isOpen]);

	const handleSuccess = (message: string) => {
		toast({ title: message, status: "success", duration: 3000 });
		onClose();
		setName("");
		setDescription("");
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (bookToEdit) {
			updateBook({
				variables: {
					updateBookInput: { id: bookToEdit.id, name, description },
				},
			});
		} else {
			createBook({ variables: { createBookInput: { name, description } } });
		}
	};

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader>{bookToEdit ? "Edit Book" : "Add New Book"}</ModalHeader>
				<ModalCloseButton />
				<ModalBody pb={6}>
					<form onSubmit={handleSubmit}>
						<VStack spacing={4}>
							<FormControl isRequired>
								<FormLabel>Name</FormLabel>
								<Input
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="Book Title"
								/>
							</FormControl>
							<FormControl isRequired>
								<FormLabel>Description</FormLabel>
								<Textarea
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder="Short description"
								/>
							</FormControl>
							<Button
								type="submit"
								colorScheme="blue"
								width="full"
								isLoading={creating || updating}>
								{bookToEdit ? "Update" : "Create"}
							</Button>
						</VStack>
					</form>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};
