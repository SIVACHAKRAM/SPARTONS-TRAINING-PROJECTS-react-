
type NameInputProps = {
  name: string;
  setName: (name : string) => void;
};

function NameInput(props: NameInputProps) {
  return (
    <div className="NameInputClass">
      <input
        type="text"
        placeholder="Enter Name"
        value={props.name}
        onChange={(e) => props.setName(e.target.value)}
      />
    </div>
  );
};

export default NameInput;