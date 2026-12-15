
import TextField from "@mui/material/TextField";

function FormField({
  label,
  name,
  type = "text",
  value,
  error,
  onChange,
  placeholder = "",
  as = "input"
}) {
  const fieldId = `order-${name}`;

  return (
    <div className="form-field">
      <TextField
        id={fieldId}
        name={name}
        label={label}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        error={Boolean(error)}
        helperText={error || " "}
        multiline={as === "textarea"}
        minRows={as === "textarea" ? 3 : undefined}
        fullWidth
        variant="outlined"
        slotProps={{
          inputLabel: {
            shrink: true
          }
        }}
        sx={{
          "& .MuiInputLabel-root": {
            color: "#555555",
            backgroundColor: "#ffffff",
            padding: "0 5px",
            zIndex: 1
          },
          "& .MuiInputLabel-root.MuiInputLabel-shrink": {
            transform: "translate(14px, -9px) scale(0.75)",
            transformOrigin: "top left"
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#b8942e"
          },
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#ffffff",
            color: "#222222"
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#cccccc"
          },
          "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#b8942e"
          },
          "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#b8942e"
          }
        }}
      />
    </div>
  );
}

export default FormField;
