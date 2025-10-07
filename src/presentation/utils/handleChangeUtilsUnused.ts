import { ChangeEvent } from "react";

/**
 * Generic controlled-input handler with automatic trimming and optional uppercasing.
 * Works for both <input> and <textarea> fields.
 */
export function handleFormChange<T>(
  e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  setFormData: React.Dispatch<React.SetStateAction<T | null>>,
  options?: { uppercase?: boolean }
) {
  const { name, value, type } = e.target;
  const checked = (e.target as HTMLInputElement).checked;

  let newValue: any = type === "checkbox" ? checked : value;

  // ✂️ Trim spaces for text/textarea
  if (type === "text" || type === "textarea") {
    newValue = newValue.trimStart(); // live trimming while typing
  }

  // 🔠 Optional uppercase transformation
  if (options?.uppercase && type === "text") {
    newValue = newValue.toUpperCase();
  }

  // 🧱 Update form state
  setFormData((prev) =>
    prev ? { ...prev, [name]: newValue } : ({ [name]: newValue } as T)
  );
}


export function handleFormChange2<T>(
  e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>,
  setFormData: React.Dispatch<React.SetStateAction<T | null>>,
  options?: { uppercase?: boolean }
) {
  const target = e.target as HTMLInputElement;
  const { name, type, value, checked } = target;
  setFormData((prev) => {
    const newValue =
      type === "checkbox"
        ? checked
        : options?.uppercase
        ? value.toUpperCase()
        : value;

    return {
      ...prev,
      [name]: newValue,
    } as T;
  });
}
