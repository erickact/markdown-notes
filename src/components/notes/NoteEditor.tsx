import { Box, HStack, Input, Tag, Textarea } from "@chakra-ui/react";
import { useState } from "react";
import type { Note } from "../../types/note";

type NoteEditorProps = {
	note: Note;
	onUpdateNote: (id: string, updatedFields: Partial<Note>) => void;
};

export const NoteEditor = ({ note, onUpdateNote }: NoteEditorProps) => {
	const [tagInput, setTagInput] = useState<string>("");

	const handleAddTag = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (event.key === "Enter") {
			event.preventDefault();
			const trimmedTag = tagInput.trim();
			if (trimmedTag.length === 0 || note.tags.includes(trimmedTag)) return;
			onUpdateNote(note.id, { tags: [...note.tags, trimmedTag] });
			setTagInput("");
		}
	};

	return (
		<Box p="4" display="flex" flexDirection="column" h="100%">
			<Input
				mb="6"
				fontSize="lg"
				fontWeight="bold"
				placeholder="Add title..."
				value={note.title}
				onChange={(e) => onUpdateNote(note.id, { title: e.target.value })}
			/>
			<HStack mb="6" flexWrap="wrap" gap="2" w="full">
				<Input
					placeholder="Add tag..."
					value={tagInput}
					onChange={(e) => setTagInput(e.target.value)}
					onKeyDown={handleAddTag}
					w="200px"
					flexShrink={0}
				/>
				{note.tags.map((tag) => (
					<Tag.Root
						key={tag}
						size="lg"
						px="3"
						colorPalette="blue"
						w="fit-content"
						borderRadius="full"
						variant="solid"
					>
						<Tag.Label>{tag}</Tag.Label>
						<Tag.EndElement>
							<Tag.CloseTrigger
								onClick={() =>
									onUpdateNote(note.id, {
										tags: note.tags.filter((t) => t !== tag),
									})
								}
							/>
						</Tag.EndElement>
					</Tag.Root>
				))}
			</HStack>
			<Textarea
				h="100%"
				placeholder="Write your markdown content here"
				value={note.content}
				onChange={(e) => onUpdateNote(note.id, { content: e.target.value })}
				backgroundColor="blue.50"
				_dark={{
					backgroundColor: "gray.800",
					color: "gray.50",
					borderColor: "gray.600",
					_placeholder: { color: "gray.400" },
				}}
			/>
		</Box>
	);
};
