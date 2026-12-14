interface TotalProps {
  totalExercises: number;
}

export const Total = (props: TotalProps) => {
   return (
    <div>
        <p>Number of exercise {props.totalExercises}</p>
    </div>
    )
};