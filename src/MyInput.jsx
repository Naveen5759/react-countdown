const MyInput = ({ typ, time, setTime }) => {
  const handleChange = (e) => {
    const val = e.target.value;
    setTime((prev) => ({ ...prev, [typ]: parseInt(val) }));
  };
  return (
    <input
      type="number"
      min={0}
      max={60}
      maxLength={2}
      style={{
        textAlign: "center",
        padding: "10px",
        width: "40px",
        height: "40px",
      }}
      value={time[typ].toString().padStart(2, "0")}
      onChange={(e) => handleChange(e)}
    />
  );
};

export default MyInput;
