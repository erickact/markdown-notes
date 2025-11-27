import {
	Box,
	CloseButton,
	HStack,
	IconButton,
	Input,
	InputGroup,
} from "@chakra-ui/react";
import { useRef } from "react";
import { GoPlus } from "react-icons/go";
import { LuSearch } from "react-icons/lu";
import { ColorModeButton } from "../ui/color-mode";

type HeaderBarProps = {
	onCreateNote: () => void;
	searchQuery: string;
	onSearchChange: (query: string) => void;
};

export const HeaderBar = ({
	onCreateNote,
	searchQuery,
	onSearchChange,
}: HeaderBarProps) => {
	const inputRef = useRef<HTMLInputElement | null>(null);

	const endElement =
		searchQuery !== "" ? (
			<CloseButton
				size="xs"
				me="-2"
				onClick={() => {
					onSearchChange("");
					inputRef.current?.focus();
				}}
			/>
		) : undefined;

	return (
		<Box as="header" w="full" borderBottom="1px solid" borderColor="gray.200">
			<HStack justify="space-between" align="center" w="full" px="4" py="2">
				<Box flex="1" fontWeight="bold" fontSize="lg">
					Markdown Notes
				</Box>
				<Box flex="1">
					<InputGroup startElement={<LuSearch />} endElement={endElement}>
						<Input
							ref={inputRef}
							placeholder="Search notes"
							value={searchQuery}
							onChange={(e) => onSearchChange(e.target.value)}
							_dark={{
								bg: "gray.800",
								color: "gray.50",
								borderColor: "gray.600",
								_placeholder: { color: "gray.400" },
							}}
						/>
					</InputGroup>
				</Box>

				<HStack flex="1" justify="flex-end">
					<Box>
						<ColorModeButton />
					</Box>
					<Box>
						<IconButton
							aria-label="Create note"
							variant="ghost"
							onClick={onCreateNote}
							backgroundColor="blue.600"
							color="white"
							_dark={{
								backgroundColor: "blue.600",
								borderColor: "gray.600",
							}}
						>
							<GoPlus size={16} />
						</IconButton>
					</Box>
				</HStack>
			</HStack>
		</Box>
	);
};
