import { Box, Button, HStack, Text, VStack } from "@chakra-ui/react";
import { Sidebar } from "./Sidebar";
import { useState, useEffect } from "react";
import type { Note } from "../../types/note";
import { NoteEditor } from "../notes/NoteEditor";
import { NotePreview } from "../notes/NotePreview";
import { HeaderBar } from "./HeaderBar";

type StoredNote = Omit<Note, "createdAt"> & { createdAt: string };
const STORAGE_KEY = "markdown-notes";

export const MainPane = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedTags, setSelectedTags] = useState<string[]>([]);
	const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

	// ----------------------------
	//   Cargar notas del storage
	// ----------------------------
	const [notes, setNotes] = useState<Note[]>(() => {
		try {
			const stored = localStorage.getItem(STORAGE_KEY);
			if (!stored) return [];
			const parsed = JSON.parse(stored) as StoredNote[];
			return parsed.map((note) => ({
				...note,
				createdAt: new Date(note.createdAt),
			}));
		} catch {
			return [];
		}
	});

	// ----------------------------
	//   Guardar notas (debounce)
	// ----------------------------
	useEffect(() => {
		const timeoutId = setTimeout(() => {
			const toStore: StoredNote[] = notes.map((n) => ({
				...n,
				createdAt: n.createdAt.toISOString(),
			}));
			localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
		}, 500);

		return () => clearTimeout(timeoutId);
	}, [notes]);
	
	// ----------------------------
	//   Recopilar todos los tags únicos
	// ----------------------------
	const allTags = Array.from(new Set(notes.flatMap((note) => note.tags)))

	  // ----------------------------
	  //   Lógica de filtrado de notas
	  // ----------------------------
	  const getFilteredNotes = () => {
		let base = notes;
	
		// 1) Filtro por TAGS
		if (selectedTags.length === 1) {
		  base = base.filter((note) =>
			note.tags.includes(selectedTags[0])
		  );
		} else if (selectedTags.length > 1) {
		  base = base.filter((note) =>
			selectedTags.every((t) => note.tags.includes(t))
		  );
		}
	
		// 2) Filtro por TEXTO
		const q = searchQuery.trim().toLowerCase();
		if (q !== "") {
		  base = base.filter((note) => {
			const titleMatch = note.title.toLowerCase().includes(q);
			const tagMatch = note.tags.some((tag) =>
			  tag.toLowerCase().includes(q)
			);
			return titleMatch || tagMatch;
		  });
		}
	
		return base;
	  };
	
	    const filteredNotes = getFilteredNotes();

	    // ----------------------------
		//   Nota seleccionada
		// ----------------------------
		const selectedNote = notes.find((note) => note.id === selectedNoteId) ?? null;


		 // ----------------------------
	  	 //   Handlers
	 	 // ----------------------------
		  const handleToggleTag = (tag: string) => {
			setSelectedTags((prev) =>
				prev.includes(tag)
					? prev.filter((t) => t !== tag)
					: [...prev, tag],
			);
		};

		const handleCreateNote = () => {
			const newNote: Note = {
				id: crypto.randomUUID(),
				title: "Untitled Note",
				content: "",
				tags: [],
				createdAt: new Date(),
			};
			setNotes((prevNotes) => [...prevNotes, newNote]);
			setSelectedNoteId(newNote.id);
		};

		const handleDeleteNote = (id: string) => {
				setNotes((prevNotes) => {
					const filtered = prevNotes.filter((note) => note.id !== id);
					if (selectedNoteId === id) {
						setSelectedNoteId(filtered[0]?.id ?? null);
					}
					return filtered;
				});
			};
	
		const handleSelectNote = (id: string) => {
			setSelectedNoteId(id);
		};
	
		const handleUpdateNote =
			(id: string, updatedFields: Partial<Note>) => {
				setNotes((prevNotes) =>
					prevNotes.map((note) =>
						note.id === id ? { ...note, ...updatedFields } : note,
					)
				);
			};


	return (
		<VStack w="full" h="full" align="stretch" gap={0}>
			<HeaderBar onCreateNote={handleCreateNote} searchQuery={searchQuery} onSearchChange={setSearchQuery}/>

			<HStack w="full" flex="1" align="stretch">
				<Box w="400px" borderRight="1px solid" borderColor="gray.200">
					<Sidebar
						notes={filteredNotes}
						selectedNoteId={selectedNoteId}
						onSelectNote={handleSelectNote}
						onDeleteNote={handleDeleteNote}
						onToggleTag={handleToggleTag}
						selectedTags={selectedTags}
						allTags={allTags}
					/>
				</Box>
				{selectedNote ? (
					<>
						<Box
							flex="1"
							h="full"
							borderRight="1px solid"
							borderColor="gray.200"
							display="flex"
							flexDirection="column"
						>
							<NoteEditor note={selectedNote} onUpdateNote={handleUpdateNote} />
						</Box>
						<Box flex="1">
							<NotePreview note={selectedNote} />
						</Box>
					</>
				) : (
					<Box
						flex="1"
						display="flex"
						justifyContent="center"
						alignItems="center"
					>
						<VStack gap="4">
							<Text fontSize="lg" color="gray.500">
								No note selected
							</Text>
							<Button backgroundColor="blue.500" onClick={handleCreateNote}>
								Create a new note
							</Button>
						</VStack>
					</Box>
				)}
			</HStack>
		</VStack>
	);
};