import { Box, Button, HStack, Tag, Text, VStack } from "@chakra-ui/react";
import type { Note } from "../../types/note";
import { FiTrash2 } from "react-icons/fi";

type SidebarProps = {
	notes: Note[];
	selectedNoteId: string | null;
	onSelectNote: (id: string) => void;
	onDeleteNote: (id: string) => void;
	onToggleTag: (tag: string) => void;
	selectedTags: string[];
	allTags: string[];
};

export const Sidebar = ({ notes, selectedNoteId, onSelectNote, onDeleteNote, onToggleTag, selectedTags, allTags }: SidebarProps) => {
	return (
		<Box h="full" p="4">
            <VStack align="flex-start">
                <Text fontWeight="bold">Filter by tags:</Text>
                <HStack gap="2">
                   {allTags.length === 0 ? (
                    <Text fontWeight="bold">No tags found</Text>
                   ) : (
                    allTags.map((tag) => {
                        const isSelected = selectedTags.includes(tag);
                        return (
                            <Button key={tag} onClick={() => onToggleTag(tag)} variant={isSelected ? "solid" : "outline"} backgroundColor={isSelected ? "blue.500" : "transparent"} borderRadius="md">
                                {tag}
                            </Button>
                        );
                    })
                   )}
                </HStack>
            </VStack>
            
            <VStack align="flex-start">
                <Text fontWeight="bold">{notes.length} notes:</Text>
                {notes.map((note) => (
                    <Tag.Root
                        key={note.id}
                        size="lg"
                        w="full"
                        mb="2"
                        backgroundColor={selectedNoteId === note.id ? "blue.50" : "transparent"}
                        border={selectedNoteId === note.id ? "1px solid #3182ce" : "transparent"}
                        onClick={() => onSelectNote(note.id)}
                        cursor="pointer"
                        py="2"
                        px="5"
                        _dark={{
                            bg: selectedNoteId === note.id ? "blue.900" : "gray.800",
                            color: "gray.50",
                            borderColor: selectedNoteId === note.id ? "blue.400" : "gray.700",
                          }}
                    >
                        <Tag.Label flex="1" w="full">
                            <VStack align="flex-start" flex="1" w="full">
                                <Text fontSize="sm">{note.title}</Text>
                                <Text fontSize="xs" color="gray.500">
                                    {note.createdAt.toLocaleString("en-US", {
                                        month: "2-digit",
                                        day: "2-digit",
                                        year: "numeric",
                                        hour: "numeric",
                                        minute: "2-digit",
                                        second: "2-digit",
                                        hour12: true,
                                    })}
                                </Text>
                                {note.tags.length > 0 && (
                                    <HStack>
                                        {note.tags.map((tag) => (
                                            <Tag.Root key={tag} size="sm" px="3" colorPalette="blue" w="fit-content" borderRadius="full" variant="solid">
                                                <Tag.Label>{tag}</Tag.Label>
                                            </Tag.Root>
                                        ))}
                                    </HStack>
                                )}
                            </VStack>
                        </Tag.Label>
                        <Tag.EndElement>
                            <Tag.CloseTrigger 
                                onClick={(e) => {
                                    e.stopPropagation(); 
                                    onDeleteNote(note.id);
                                }}
                                color="red.500"
                                _hover={{ color: "red.600" }}
                            >
                                <FiTrash2 size={16} />
                            </Tag.CloseTrigger>
                        </Tag.EndElement>
                    </Tag.Root>
                    ))}
            </VStack>
		</Box>
	);
};