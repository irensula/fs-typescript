export interface CoursePart {
  name: string;
  exerciseCount: number;
}

interface ContentProps {
  parts: CoursePart[];
}

export const Content = ({ parts }: ContentProps) => {
   return (
    <div>
      <ul>
        {parts.map((part) => (
          <li key={part.name}>
            {part.name}: {part.exerciseCount}
          </li>
        ))}
      </ul>
    </div>
    )
};