import type { CoursePart } from "../types";
import "../App.css"; 

const assertNever = (part: never): never => {
  throw new Error(`Unknown course part: ${part}`);
};

export const Part = (props: CoursePart) => {
    switch (props.kind) {
    case "basic":
      return (
        <div>
          <p className="bold">{props.name} {props.exerciseCount}</p>
          <p className="italic">{props.description}</p>
        </div>
      );

    case "group":
      return (
        <div>
          <p className="bold">{props.name} {props.exerciseCount}</p>
          <p>Group projects: {props.groupProjectCount}</p>
        </div>
      );

    case "background":
      return (
        <div>
          <p className="bold">{props.name} {props.exerciseCount}</p>
          <p className="italic">{props.description}</p>
          <p>Background material: {props.backgroundMaterial}</p>
        </div>
      );

    case "special":
      return (
        <div>
          <p className="bold">{props.name} {props.exerciseCount}</p>
          <p className="italic">{props.description}</p>
          <p>required skills: {props.requirements.join(", ")}</p>
        </div>
      );

    default:
      return assertNever(props);
  }
};