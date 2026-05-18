type InterestInputProps = {
  interest: string;
  setInterest: React.Dispatch<React.SetStateAction<string>>;
};

export const InterestInput = ({ interest, setInterest }: InterestInputProps) => {
  return (
    <input
      type="text"
      placeholder="Enter Interests"
      value={interest}
      onChange={(e) => setInterest(e.target.value)}
    />
  );
};

export default InterestInput;
