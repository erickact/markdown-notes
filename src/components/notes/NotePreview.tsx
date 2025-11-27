import { Box, Text } from "@chakra-ui/react";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import type { Note } from "../../types/note";

type NotePreviewProps = {
	note: Note | null;
};

export const NotePreview = ({ note }: NotePreviewProps) => {
	if (!note) {
		return (
			<Box p="4">
				<Text fontSize="md" color="gray.500">
					Preview will appear here…
				</Text>
			</Box>
		);
	}

	if (!note.content.trim()) {
		return (
			<Box p="4">
				<Text fontSize="md" color="gray.500">
					Preview will appear here…
				</Text>
			</Box>
		);
	}

	return (
		<Box p="4" className="markdown-body">
			<ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
				{note.content}
			</ReactMarkdown>
		</Box>
	);
};
