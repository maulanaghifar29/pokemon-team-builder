import {
  Accordion,
  SearchField,
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@heroui/react";
import { motion } from "framer-motion";
import { Sliders, Bars, Pencil, SquarePlus, TrashBin } from "@gravity-ui/icons";

type Props = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSearch: (value: string) => void;
};

export default function AccordionSearch({
  isOpen,
  onOpenChange,
  onSearch,
}: Props) {
  return (
    <Accordion
      hideSeparator
      className="w-full"
      expandedKeys={isOpen ? new Set(["filter"]) : new Set()}
      onExpandedChange={(keys) => {
        onOpenChange(keys.has("filter"));
      }}
    >
      <Accordion.Item id="filter">
        <Accordion.Panel>
          <Accordion.Body className="py-2 px-4 flex items-center gap-2">
            <SearchField name="search" className={`w-full font-patrick`}>
              <SearchField.Group
                className={`border-2 border-poke-blue focus-within:ring-2 focus-within:ring-poke-yellow/40`}
              >
                <SearchField.SearchIcon />
                <SearchField.Input
                  placeholder="Search..."
                  onChange={(event) => onSearch(event.target.value)}
                />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
            <Popover>
              <PopoverTrigger>
                <Button
                  isIconOnly
                  className={`${isOpen === true ? "bg-poke-yellow" : "bg-poke-yellow/45"}  transition-all duration-300 border-2 border-poke-blue rounded-xl`}
                  aria-label="Filter"
                >
                  <Sliders className="text-poke-blue" />
                </Button>
              </PopoverTrigger>
              <PopoverContent>
                <div className="font-patrick w-64 p-4">
                  <h3 className="font-bold">Filters</h3>

                  <div className="mt-4"></div>
                </div>
              </PopoverContent>
            </Popover>
          </Accordion.Body>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}
