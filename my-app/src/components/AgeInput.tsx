
type AgeInputProps = {
  age: number;
  setAge: (age : number) => void;
}
 function AgeInput(props : AgeInputProps) {
  return (
    <input
      type="text"
      placeholder="Enter Age"
      value={props.age}
      onChange={(e) => props.setAge(Number(e.target.value))}
    />
  );
};

export default AgeInput;



