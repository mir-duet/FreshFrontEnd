"use client";
import { useState, useCallback, useEffect } from "react";
import { z, ZodError, ZodSchema } from "zod";

interface UseCrudFormProps<TGet, TPost = TGet, TPut = TPost> {
  refreshDB?: () => Promise<TGet[]> | void;
  deleteDB: (id: string) => Promise<void>;
  getDatasDB: () => Promise<TGet[]>;
  getDataDB?: (id: string) => Promise<TGet>;
  updateDB?: (id: string, item: TPut) => Promise<TGet | void>;
  createDB?: (item: TPost) => Promise<TGet | void>;
  validationSchema?: ZodSchema<TPost>; //Zod Validation Schema
  defaultValues?: Partial<TGet>; // Default values for the form
}
export function useCrudForm<TGet, TPost = TGet, TPut = TGet>({
  refreshDB,
  deleteDB,
  getDatasDB,
  getDataDB,
  updateDB,
  createDB,
  validationSchema,
  defaultValues = {},
}: UseCrudFormProps<TGet, TPost, TPut>) {
  const [showHeader, setShowHeader] = useState(true);
  const [showList, setShowList] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [error, setError] = useState<string | null>(null); 
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  const [success, setSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState<TGet | null>(null);
  const [selectedItem, setSelectedItem] = useState<TGet | null>(null);
  const [items, setItems] = useState<TGet[]>([]);

//****************Fatch Data from Database**************** */
//****************Fetch all items**************** */
const fetchDatasFromDB = useCallback(async () => {
  console.log("fetchDatasFromDB");
  try {
    setLoading(true);
    const data = await getDatasDB();
      setItems(data);              
  } catch (err: any) {
    setError(err?.message ?? "Failed to fetch items");
  } finally {
    setLoading(false);
  }
}, []);
//****************Fetch single item**************** */
const fetchDataFromDB = useCallback(
  async (id: string) => {
    console.log("fetchDataFromDB");
    if (!getDataDB) return;
    try {
      setLoading(true);
      const data = await getDataDB(id);
      setSelectedItem(data);
    } catch (err: any) {
      setError(err?.message ?? "Failed to fetch item");
    } finally {
      setLoading(false);
    }
  },
  []
);
//****************CRUD Form Handlers**************** */
//****************UseEffect**************** */
  useEffect(() => {
    console.log("useEffect");
    fetchDatasFromDB();
  }, [fetchDatasFromDB]);
//****************Set Initial Values**************** */
  const setInitialValues = useCallback(() => {
    console.log("setInitialValues");
    setError(null);
    setValidationErrors({});
    setSuccess(null);
    setIsSubmitting(true);
  }, []);
  //****************Set Final Values**************** */
  const setFinalValues = useCallback(() => {
    console.log("setFinalValues");
    setIsSubmitting(false);
  }, []);

//****************View Create Form**************** */
  const viewCreateForm = useCallback(() => {
      console.log("viewCreateForm");
      setShowCreateForm(true);
      setShowList(false);
      setShowUpdateForm(false);
      setShowDeleteModal(false);
      setShowHeader(false);
      setFormData({
        ...defaultValues,
        isActive: true,
      } as TGet);
    }, [defaultValues]);
    //****************View Update Form**************** */
    const viewUpdateForm = useCallback((id: string, item: TGet) => {
      console.log("viewUpdateForm");
      console.log(item);
      setSelectedItem(item);
      setFormData(item);
      setShowList(false);
      setShowCreateForm(false);
      setShowUpdateForm(true);
      setShowDeleteModal(false);
      setShowHeader(false);
    }, []);

//****************View Delete Modal**************** */
  const viewDeleteModal = useCallback((item: TGet) => {
      console.log("viewDeleteModal");
      console.log(item);
      setSelectedItem(item);
      setShowDeleteModal(true);
    }, []);

//****************Handle Cancel**************** */
  const handleCancel = useCallback(() => {
    console.log("handleCancel");
    resetDefault();
  }, []);

  const refreshList = useCallback(()=>{
    console.log("refreshList");
    fetchDatasFromDB();
  }, [fetchDatasFromDB]);
//****************Reset Default**************** */
  const resetDefault = useCallback(() => {
    console.log("resetDefault");
    setError(null);
    setValidationErrors({});
    setSuccess(null);
    setFormData(null);
    setSelectedItem(null);
    setShowHeader(true);
    setShowList(true); 
    setLoading(false);
    setIsSubmitting(false);
    setShowCreateForm(false);
    setShowDeleteModal(false);
    setShowUpdateForm(false);
  }, []);
  //****************Reset Default Create Form**************** */
  const resetDefaultCreate = useCallback(async () => {
    console.log("resetDefaultCreate");
    setShowList(true);
    setShowHeader(true);
    setShowCreateForm(false);
    setFormData(null);
    await fetchDatasFromDB();
  }, [fetchDatasFromDB]);
  //****************Reset Default Update Form**************** */
  const resetDefaultUpdate = useCallback(async () => {
    console.log("resetDefaultUpdate");
    setShowList(true);
    setShowHeader(true);
    setShowUpdateForm(false);
    setFormData(null);
    setSelectedItem(null);
    await fetchDatasFromDB();
  }, [fetchDatasFromDB]);
  //****************Reset Default Delete Modal**************** */
  const resetDefaultDelete = useCallback(async () => {
    console.log("resetDefaultDelete");
    setShowDeleteModal(false);
    setSelectedItem(null);
    await fetchDatasFromDB();
  }, [fetchDatasFromDB]);

//****************Validate Data**************** */
  const validateData = useCallback(
    (item: any) => {
      if (!validationSchema) return true;
      try {
        validationSchema.parse(item);
        setValidationErrors({});
        return true;
      } catch (err) {
        if (err instanceof ZodError) {
          const fieldErrors: Record<string, string> = {};
          err.issues.forEach((issue) => {
            if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
          });
          setValidationErrors(fieldErrors);
        }
        return false;
      }
    },
    [validationSchema]
  );


//****************************CRUD from Database******************* */
//****************Handle Create Submit**************** */
  const handleCreateSubmit = useCallback(async (item: TPost): Promise<TGet | undefined> => {
    console.log("handleCreateSubmit");
    setInitialValues();
    try {
      const valid = validateData(item);
      if (!valid) return;
      // 🧼 Trim all string values before sending to backend
      const cleaned = Object.fromEntries(
        Object.entries(item as Record<string, any>).map(([key, val]) =>
          typeof val === "string" ? [key, val.trim()] : [key, val]
        )
      ) as TPost;
      
      if (!createDB) throw new Error("Create function not provided");
      const result = await createDB(cleaned) as TGet | undefined;
      if (result) {
        setSuccess('Item created successfully');
        resetDefaultCreate();
      }
      return result;
    } 
    catch (err: any) {
      setError(err?.message ?? "Error while saving");
    }
    finally {
      setFinalValues();
    }
  }, [setFinalValues,validateData, createDB, resetDefaultCreate, setInitialValues, ]);

//****************Handle Update Submit**************** */
  const handleUpdateSubmit = useCallback(async (id: string, item: TPut): Promise<TGet | undefined> => {
    console.log("handleUpdateSubmit");
    if (!updateDB) return;
    setInitialValues();
    try {
      const valid = validateData(item);
      if (!valid) return;
      // 🧼 Trim all string values before sending to backend
      const cleaned = Object.fromEntries(
        Object.entries(item as Record<string, any>).map(([key, val]) =>
          typeof val === "string" ? [key, val.trim()] : [key, val]
        )
      ) as TPut;
      const result = await updateDB(id, cleaned) as TGet | undefined;
      if (result) {
        setSuccess('Item updated successfully');
        resetDefaultUpdate();
      }
      return result;
    } 
    catch (err: any) {
      setError(err?.message ?? "Failed to update item");
    }
    finally {
      setFinalValues();
    }
  }, [setInitialValues, updateDB, resetDefaultUpdate, setFinalValues]);

//****************Handle Delete Submit**************** */
  const handleDeleteSubmit = useCallback(
    async (id: string) => {
      try {
        if (!id) return;
        setInitialValues();
        await deleteDB(id);
        setSuccess("Item deleted successfully");
        resetDefaultDelete();
      } catch (err: any) {
        setError(err?.message ?? "Failed to delete item");
      } finally {
        setFinalValues();
      }
    },
    [setInitialValues, deleteDB, resetDefaultDelete, setFinalValues]
  );  

//****************Return Values**************** */
  return {
    loading,
    setLoading,
    showHeader,
    setShowHeader,
    showList,
    setShowList,
    showCreateForm,
    setShowCreateForm,
    showUpdateForm,
    setShowUpdateForm,
    showDeleteModal,
    setShowDeleteModal,
    isSubmitting,
    setIsSubmitting,
    error,
    setError,
    validationErrors,
    setValidationErrors,
    success,
    setSuccess,
    items,
    setItems,
    selectedItem,
    setSelectedItem,
    formData,
    setFormData,
    fetchDatasFromDB,
    fetchDataFromDB,
    handleCancel,
    handleCreateSubmit,
    handleUpdateSubmit,
    handleDeleteSubmit,
    viewCreateForm,
    viewUpdateForm,
    viewDeleteModal,
    refreshList,
    resetDefault,
    resetDefaultCreate,
    resetDefaultUpdate,
    resetDefaultDelete,
  };
}