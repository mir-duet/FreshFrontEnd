import { ChangeEvent, useCallback } from "react";
import { z, ZodSchema } from "zod";

type UseInputHandlerProps<T> = {
  setFormData: React.Dispatch<React.SetStateAction<T>>;
  validationSchema?: ZodSchema<T>;
  setValidationErrors?: React.Dispatch<React.SetStateAction<Record<string, string>>>;
};

export function useInputHandler<T>({
  setFormData,
  validationSchema,
  setValidationErrors,
}: UseInputHandlerProps<T>) {
  return useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, options?: { uppercase?: boolean; capitalize?: boolean }) => {
      const target = e.target as HTMLInputElement; // Type assertion since we know it's an input element when accessing checked
      const { name, type, value, checked } = target;

      const newValue = type === "checkbox"
      ? checked
      : options?.uppercase
      ? value.toUpperCase()
      : options?.capitalize
      ? value
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")
      : value;

      setFormData(prevFormData => {
        const updatedFormData = {
          ...(prevFormData || {} as any),
          [name]: newValue
        } as T;

        // Run Zod validation if schema and setter are provided
        if (validationSchema && setValidationErrors) {
          try {
            validationSchema.parse(updatedFormData);
            setValidationErrors({});
          } catch (err) {
            if (err instanceof z.ZodError) {
              const fieldErrors: Record<string, string> = {};
              err.issues.forEach((issue) => {
                if (issue.path?.[0]) {
                  fieldErrors[String(issue.path[0])] = issue.message;
                }
              });
              setValidationErrors(fieldErrors);
            }
          }
        }

        return updatedFormData;
      });
    },
    [validationSchema, setValidationErrors, setFormData]
  );
}
