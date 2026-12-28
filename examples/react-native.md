# Using arabic-helpers-js with React Native

From your React Native app, run `npm install @mohmad-dev/arabic-helpers-js`.
Save this component as `OrderForm.tsx`.

```tsx
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { formatEgp, normalizeEgyptianMobile } from "@mohmad-dev/arabic-helpers-js";

export default function OrderForm({ onConfirm }: { onConfirm: (phone: string) => void }) {
  const [input, setInput] = useState("");
  const phone = normalizeEgyptianMobile(input);

  return (
    <View>
      <Text>{formatEgp(125.5, { arabicDigits: true })}</Text>
      <TextInput
        accessibilityLabel="Egyptian mobile number"
        keyboardType="phone-pad"
        value={input}
        onChangeText={setInput}
      />
      <Button
        title="Confirm"
        disabled={phone === null}
        onPress={() => {
          if (phone !== null) onConfirm(phone);
        }}
      />
    </View>
  );
}
```

The price reads `١٢٥٫٥٠ ج.م.`. The input keeps the digits and spaces as typed.
For example, `٠١٠١` leaves the button disabled. Entering `٠١٠١ ٢٣٤ ٥٦٧٨`
enables it, and pressing **Confirm** passes `+201012345678` to `onConfirm`.
