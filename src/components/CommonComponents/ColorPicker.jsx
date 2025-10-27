import { TextField, InlineStack } from "@shopify/polaris";

export const ColorField = ({ label, value, onChange }) => {
  return (
    <InlineStack blockAlign="end" gap={'200'}>
      <div style={{ flex: '1' }}>
        <TextField
          label={label}
          value={value}
          onChange={onChange}
          autoComplete="off"

        /></div>
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          overflow: "hidden",
        }}
      >
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            padding: 0,
            cursor: "pointer",
          }}
        />
      </div>
    </InlineStack>
  );
}
