import type { CoursePart } from "../types";
import { Part } from "./Part";

interface ContentProps {
  parts: CoursePart[];
}

export const Content = ({ parts }: ContentProps) => {
  return (
    <div>
      {parts.map(part => (
        <Part key={part.name} {...part} />
      ))}
    </div>
  );
};